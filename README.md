# 🔐 Cipher OTP – One-Time Pad Encryption System

Cipher OTP is an educational cryptography project that demonstrates the **One-Time Pad (OTP)** encryption and decryption technique through an interactive web application.

The project helps users understand how plaintext is transformed into ciphertext using a random secret key, how decryption works, and why proper key management is essential for security.

## 🚀 Features

- **OTP Encryption:** Encrypt messages using a generated or manually entered secret key.
- **OTP Decryption:** Recover the original message using the correct secret key.
- **Random Key Generation:** Generate random alphabetic keys using the Web Crypto API.
- **Live Key Counter:** See how many key letters you have against how many the message needs.
- **Copy and Transfer:** Copy any result, or send the ciphertext and key straight to the decrypt panel.
- **Clear Error Messages:** Problems such as a wrong key length are explained in the page instead of pop-ups.
- **Algorithm Demonstration:** View step-by-step encryption calculations in a colour-coded table.
- **Security Analysis:** Explore OTP attacks, countermeasures and security properties.
- **OTP History:** Learn about the development of One-Time Pad cryptography on a timeline.
- **Real-Life Applications:** Explore historical and educational applications.
- **Limitations:** Understand the practical challenges of OTP.
- **References:** Access resources used in the project.
- **Responsive Design:** Works on desktop, tablet and mobile, with a collapsible mobile menu.
- **Accessibility:** Keyboard navigation, visible focus, skip link and reduced-motion support.

## 🎨 Design

The interface uses one colour code everywhere on the site:

| Colour | Meaning |
|---|---|
| Blue | Plaintext |
| Red-orange | Secret key |
| Green | Ciphertext |

Typography uses **IBM Plex Sans** for text and **IBM Plex Mono** for keys and ciphertext, loaded from Google Fonts. Without an internet connection the page falls back to system fonts.

## 🛠️ Technologies Used

- HTML5 – Website structure
- CSS3 – Styling, design tokens and responsive layout
- JavaScript – Encryption, decryption and interactive functionality
- Web Crypto API – Secure random key generation

## 📂 Project Structure

```text
Cipher OTP/
│
├── css/
│   └── style.css        # Design system and layout
│
├── js/
│   ├── encrypt.js       # Key generation and OTP encryption
│   ├── decrypt.js       # OTP decryption
│   └── script.js        # Page behaviour, validation, navigation, demo
│
├── index.html
└── README.md
```

## ⚙️ How to Run the Project

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR-USERNAME/Cipher-OTP.git
   ```

2. Open the project folder in Visual Studio Code.

3. Open `index.html` using the VS Code Live Server extension.

4. Use the navigation menu to explore encryption, decryption, algorithm demonstration and security analysis.

## 🕹️ How to Use the App

1. Go to **Encrypt & Decrypt** and type a message.
2. Press **Generate random key**. The key gets one letter for every letter in the message.
3. Press **Encrypt message** to see the ciphertext.
4. Press **Use in decrypt** to move the ciphertext and key to the decrypt panel, then press **Decrypt message** to get the original text back.
5. Open **Algorithm** and press **Use the HELLO example** to see the calculation for each letter.

## 🔑 How OTP Encryption Works

The One-Time Pad uses a secret key to encrypt plaintext.

For alphabetic characters, each letter is converted into a number from 0 to 25.

**Encryption Formula:**

```text
C = (P + K) mod 26
```

**Decryption Formula:**

```text
P = (C - K + 26) mod 26
```

Where:

- P = Plaintext value
- K = Secret key value
- C = Ciphertext value

### Example

| Input | Value |
|---|---|
| Plaintext | HELLO |
| Secret Key | XMCKL |
| Ciphertext | EQNVZ |

Worked out for the first letter: H (7) + X (23) = 30, and 30 mod 26 = 4, which is E.

## 🔒 Security Information

A correctly implemented One-Time Pad provides perfect secrecy when:

- The key is truly random and uniformly distributed.
- The key is as long as the message.
- The key remains secret.
- The key is used only once.

**Educational Disclaimer:** This project is intended for learning and demonstration purposes. It is not a production-ready secure messaging application. The current implementation processes alphabetic characters while preserving spaces, numbers and punctuation. It does not automatically prevent key reuse or provide message authentication.

## 📚 Learning Objectives

- Understand symmetric encryption.
- Learn OTP encryption and decryption.
- Understand random secret key generation.
- Explore perfect secrecy.
- Study cryptographic attacks and countermeasures.
- Practice frontend web development with JavaScript.

## 👨‍💻 Project Information

**Project Name:** Cipher OTP  
**Project Type:** Information Security / Cryptography  
**Cipher:** One-Time Pad (OTP)  
**Development:** HTML, CSS and JavaScript

## 📄 License

This project is developed for educational and academic purposes.
