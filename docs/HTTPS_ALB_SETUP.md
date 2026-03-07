# HTTPS on Frontend ALB – Step-by-step (certs folder + ACM)

ALB pe HTTPS enable karne ke liye: pehle certificate **AWS ACM** me import karo, phir ALB pe **HTTPS:443** listener add karo.

---

## 1. Tumhare paas kya hona chahiye

| File | Kya hai | Tumhare paas? |
|------|--------|----------------|
| **Private key** | `certs/etelios-com.key` | ✅ (already in repo/certs) |
| **CSR** | `certs/etelios-com.csr` | ✅ (CA ko bheja gaya) |
| **Issued certificate** | CA se mila hua **domain certificate** (.crt / .pem) | ⬅️ Ye chahiye |
| **Chain / CA bundle** | CA ka intermediate + root (.pem) | ⬅️ Ye chahiye |

**Agar CA se abhi tak certificate download nahi kiya:**  
CSR ko jahan se certificate liya (BigRock / Sectigo / DigiCert, etc.) wahan **reissue** ya **download certificate** karke do files milti hain:

- **Your certificate** (server cert) → isko `certificate.pem` ya `certificate.crt` save karo  
- **CA bundle / chain** (intermediate + root) → isko `chain.pem` ya `ca-bundle.crt` save karo  

Dono ko **certs/** folder me rakh do (names exactly ye rakhna easy rehta hai):

```
certs/
  etelios-com.key      ← pehle se hai
  etelios-com.csr      ← pehle se hai
  certificate.pem      ← CA se download karke yahan rakho (your domain cert)
  chain.pem            ← CA bundle yahan rakho
```

**.gitignore:** `certs/*.pem` aur `certs/*.key` ignore ho rahe hon (sensitive). Sirf **private key** kabhi commit mat karna.

---

## 2. Certificate ACM me import karna (ap-south-1)

Repo root se run karo (certs/ wale path use karte hue):

```bash
CERT=certs/certificate.pem \
KEY=certs/etelios-com.key \
CHAIN=certs/chain.pem \
./scripts/import-cert-to-aws.sh --region ap-south-1
```

Agar certificate/chain ke names alag hain (e.g. `etelios_com.crt`, `ca-bundle.crt`), to path change karo:

```bash
CERT=certs/etelios_com.crt \
KEY=certs/etelios-com.key \
CHAIN=certs/ca-bundle.crt \
./scripts/import-cert-to-aws.sh --region ap-south-1
```

**Output** me **Certificate ARN** dikhega (e.g. `arn:aws:acm:ap-south-1:123456789012:certificate/abc-...`). Is ARN ko copy karo – next step me ALB pe lagaoge.

---

## 3. ALB pe HTTPS listener add karna (Console)

1. **AWS Console** → **EC2** → **Load balancing** → **Load Balancers**  
   → **etelios-frontend-alb** select karo (region: **ap-south-1**).

2. **Listeners** tab → **Add listener**.

3. **Listener** section:
   - **Protocol:** **HTTPS**
   - **Port:** **443**
   - **Default SSL certificate:** **From ACM** select karo  
     → dropdown me **\*.etelios.com** wala certificate choose karo (jo abhi import kiya).

4. **Default action:**
   - **Forward to** → **etelios-shell-tg** (ya jo shell target group hai).
   - **Protocol (to target):** **HTTP** (ALB HTTPS terminate karega, target ko HTTP bhejega).

5. **Add** / **Save** karo.

Ab **HTTPS:443** pe traffic aayega, ALB SSL terminate karega, aur backend ko HTTP forward karega.

---

## 4. Custom domain use karna (optional but recommended)

Abhi URL ALB ka hostname hai:  
`http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com`  
Chrome isko HTTPS pe le jata hai, isliye HTTPS listener zaroori tha.

**Better:** Ek **custom domain** (e.g. `app.etelios.com` ya `hrms.etelios.com`) use karo:

1. **Route 53** (ya jahan DNS hai) me **A / ALIAS** record banao:  
   `app.etelios.com` → **etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com** (ALB).

2. Certificate **\*.etelios.com** hai to `app.etelios.com` usi se cover ho jayega.

3. Users ko batao: **https://app.etelios.com** use karein – Chrome bhi happy, SSL bhi same cert se.

---

## 5. Verify

- Browser me: `https://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com` (HTTPS)  
  Ya custom domain: `https://app.etelios.com`  
  Lock icon + certificate sahi dikhna chahiye.
- Agar HTTP open karo to ALB pe **optional:** HTTP:80 listener se **Redirect** to HTTPS:443 set kar sakte ho (Console → Listener → Edit → Redirect to HTTPS).

---

## Short checklist

1. [ ] CA se **certificate.pem** + **chain.pem** download karke **certs/** me rakhe.
2. [ ] `CERT=certs/certificate.pem KEY=certs/etelios-com.key CHAIN=certs/chain.pem ./scripts/import-cert-to-aws.sh --region ap-south-1` run kiya, ARN copy kiya.
3. [ ] ALB **Listeners** me **HTTPS:443** listener add kiya, **Default SSL certificate** = ACM wala **\*.etelios.com**.
4. [ ] (Optional) Custom domain DNS ALB ki taraf point kiya, users ko `https://app.etelios.com` use karne ko bola.

Isske baad Chrome automatic HTTPS use karega aur “site can’t be reached” (SSL ki wajah se) nahi aana chahiye.
