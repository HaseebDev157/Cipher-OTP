
// ===================================
// ONE-TIME PAD ENCRYPTION
// ===================================


// 1. Generate a secure random OTP key
function generateRandomKey(length) {

    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let key = "";

    while (key.length < length) {

        const randomValues = new Uint8Array(64);

        crypto.getRandomValues(randomValues);

        for (const value of randomValues) {

            // Reject values 234-255 to avoid modulo bias
            if (value >= 234) {
                continue;
            }

            const index = value % 26;

            key += alphabet[index];

            if (key.length === length) {
                break;
            }
        }
    }

    return key;
}


// 2. Encrypt the plaintext
function encryptMessage(plainText, key) {

    let encryptedText = "";

    let keyIndex = 0;

    // Convert key to uppercase
    key = key.toUpperCase();

    // Check key length
    const letterCount = (plainText.match(/[a-z]/gi) || []).length;

    if (!/^[A-Z]+$/.test(key) || key.length !== letterCount) {
        throw new Error(
            "Key must contain exactly one letter for each alphabetic character in the message."
        );
    }

    // Process each character
    for (let char of plainText) {

        // Check whether character is an alphabetic letter
        if (/[a-z]/i.test(char)) {

            const isUpperCase = char === char.toUpperCase();

            // Convert plaintext letter to number (0-25)
            const plainNumber =
                char.toUpperCase().charCodeAt(0) - 65;

            // Convert key letter to number (0-25)
            const keyNumber =
                key.charCodeAt(keyIndex) - 65;

            // OTP encryption formula
            const cipherNumber =
                (plainNumber + keyNumber) % 26;

            // Convert number back to letter
            let cipherChar =
                String.fromCharCode(cipherNumber + 65);

            // Preserve original letter case
            if (!isUpperCase) {
                cipherChar = cipherChar.toLowerCase();
            }

            encryptedText += cipherChar;

            // Move to next key character
            keyIndex++;

        } else {

            // Preserve spaces, numbers and punctuation
            encryptedText += char;
        }
    }

    return encryptedText;
}
