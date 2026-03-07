# HTTPS on ALB – Manual Steps (Console + CLI)

Sirf manual steps – bina script ke. Ek-ek karke karo.

---

## Step 1: Certificate files tayyar karo

Tumhare paas ab:
- **certs/certificate.pem** – domain cert (already save ho chuka)
- **certs/etelios-com.key** – private key (pehle se hai)

**Chain file (zaroori):**  
Sectigo se jab certificate download kiya tha, wahan **2–3 files** milti hain:
- **Your certificate** (server cert) – ye certificate.pem me hai  
- **CA Bundle / Intermediate / Chain** – isko **certs/chain.pem** bana ke rakho  

Agar chain abhi nahi hai:
1. Sectigo dashboard login karo → apna certificate select karo  
2. "Download" / "Reissue" / "Certificate chain" se **intermediate + root** wali file download karo  
3. Us file ka content copy karke **certs/chain.pem** me paste karo (PEM format: `-----BEGIN CERTIFICATE-----` … `-----END CERTIFICATE-----`)

Ya Sectigo support / knowledge base me "Sectigo Public Server Authentication CA DV R36" chain search karke PEM download karo.

---

## Step 2: IAM permission do (ACM import ke liye)

Abhi error aa raha tha: *User is not authorized to perform acm:ImportCertificate*.

**Agar user pe already 10 managed policies attach hain** → Nayi policy attach nahi ho sakti. **Inline policy use karo** (inline policy 10-ki limit me nahi aati).

---

### Option 1: Existing inline policy me sirf ek action add karo (2048 limit full ho to)

Agar "exceeds 2048 character limit" aa raha hai to **nayi inline policy mat banao**. Koi **existing inline policy** khol ke uske JSON me ek hi action add karo:

1. **IAM** → **Users** → **etelios-yuvraj** → **Permissions**  
2. **Inline policies** me se koi bhi ek policy pe **Edit** (ya policy name pe click)  
3. **JSON** tab me jao. Kisi bhi `"Action": ["...", "..."]` wale block me **ek entry add** karo: `"acm:ImportCertificate"`  
   - Example: pehle `"Action": ["s3:GetObject", "ec2:DescribeInstances"]` tha to ban jaye:  
     `"Action": ["s3:GetObject", "ec2:DescribeInstances", "acm:ImportCertificate"]`  
4. **Save**  

Isse nayi policy nahi banti, sirf ~25 character add hote hain – limit rarely exceed hoti hai. Phir isi user se Step 3 (ACM import) karo.

---

### Option 1b: Inline policy add karo (sirf jab 2048 limit me space ho)

Agar inline policies ka total 2048 se **kam** hai to hi nayi inline policy banao:

1. **IAM** → **Users** → **etelios-yuvraj** → **Add permissions** → **Create inline policy**  
2. **JSON** tab pe ye paste karo:  
   `{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"acm:ImportCertificate","Resource":"*"}]}`  
3. **Next** → Policy name: `ACMImportInline` → **Create policy**

---

### Option 2: Managed policy attach (sirf tab jab 10 se kam policies hon)

1. **IAM** → **Users** → **etelios-yuvraj**  
2. **Add permissions** → **Attach policies directly**  
3. **AWSCertificateManagerFullAccess** search karke attach karo  

Ya custom managed policy banao (JSON upar wala), phir usko attach karo – **sirf agar user pe abhi 10 se kam policies hain**.

---

### Option 3: Temporary managed policy swap (10 policy full + inline 2048 full)

Agar na inline me space hai na nayi managed policy attach ho sakti:

1. **IAM** → **Users** → **etelios-yuvraj** → **Permissions**  
2. **Attached policies** me se koi **ek aisi policy** jo abhi zaroori nahi (e.g. koi dev/test wali) uspe **Detach** karo → ab 9 policies rahengi  
3. **Add permissions** → **Attach policies directly** → **AWSCertificateManagerFullAccess** search karke attach karo  
4. **Step 3** (ACM import) karo – CLI script ya Console, dono chal jayega  
5. Import ke baad **AWSCertificateManagerFullAccess** **Detach** karo  
6. Jo policy Step 2 me detach ki thi, woh dubara **Attach** kar do  

Sirf 5–10 minute ke liye swap – limit same rahegi, ek baar import ho jayega.

---

### Option 4: Admin/root se import

Agar koi aur AWS user/role ke paas admin hai (ya tum root se login kar sakte ho), usi se Step 3 (ACM import) ek baar karwa lo.

---

## Step 3: Certificate ACM me import karo

**3A – AWS Console se (recommended):**

1. **AWS Console** → **Certificate Manager (ACM)**  
   - Region: **ap-south-1** (ALB jis region me hai wahi)  
2. **Import certificate**  
3. **Certificate body:**  
   - **certs/certificate.pem** kholo, saara content (-----BEGIN CERTIFICATE----- se -----END CERTIFICATE----- tak) copy karke yahan paste karo  
4. **Certificate private key:**  
   - **certs/etelios-com.key** ka saara content copy karke yahan paste karo  
5. **Certificate chain:**  
   - **certs/chain.pem** ka content paste karo (agar nahi hai to skip kar sakte ho; kuch CAs bina chain bhi chal jate hain)  
6. **Next** → **Import**  
7. Import ke baad list me certificate dikhega – uska **Certificate ARN** copy kar lo (e.g. `arn:aws:acm:ap-south-1:383234048604:certificate/xxxxx`)

**3B – CLI se (agar IAM fix ho chuka ho):**

```bash
cd /path/to/hrms-frontend

aws acm import-certificate \
  --region ap-south-1 \
  --certificate fileb://certs/certificate.pem \
  --private-key fileb://certs/etelios-com.key \
  --certificate-chain fileb://certs/chain.pem
```

(agar chain.pem nahi hai to `--certificate-chain` wala line hata do; script pehle bina chain try karta hai)

Output me **CertificateArn** aayega – use copy karo.

---

## Step 4: ALB pe HTTPS listener add karo

1. **EC2** → **Load balancing** → **Load Balancers**  
2. **etelios-frontend-alb** select karo (region **ap-south-1**)  
3. **Listeners** tab → **Add listener**  
4. **Protocol:** **HTTPS**  
5. **Port:** **443**  
6. **Security policy:** default (e.g. ELBSecurityPolicy-TLS13-1-2-2021-06)  
7. **Default SSL certificate:**  
   - **From ACM** choose karo  
   - Dropdown me **\*.etelios.com** wala certificate select karo (jo abhi import kiya)  
8. **Default action:**  
   - **Forward to** → **etelios-shell-tg** (ya jo shell ka target group hai)  
   - Target group protocol: **HTTP**  
9. **Add** / **Save**

Ab **HTTPS:443** pe traffic aayega, ALB SSL terminate karega, target group ko HTTP bhejega.

---

## Step 5: Verify

- Browser me jao:  
  `https://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com`  
- Lock icon + certificate sahi dikhna chahiye.  
- Agar custom domain use karte ho (e.g. app.etelios.com), to DNS me us domain ko isi ALB ki taraf point karo, phir `https://app.etelios.com` try karo.

---

## Short checklist

| # | Kaam | Done? |
|---|------|--------|
| 1 | certs/chain.pem add kiya (Sectigo se CA bundle) | ☐ |
| 2 | IAM me acm:ImportCertificate (ya ACM full access) diya | ☐ |
| 3 | ACM me certificate import kiya (Console ya CLI), ARN copy kiya | ☐ |
| 4 | ALB → Listeners → HTTPS:443 add kiya, ACM cert attach kiya | ☐ |
| 5 | Browser me https:// ALB URL open karke check kiya | ☐ |

Bas inhi steps se manual HTTPS ho jayega.
