
 // ===================================
 // ONE-TIME PAD DECRYPTION
 // ===================================

function decryptMessage(cipherText, key) {

    let decryptedText = "";

    let keyIndex = 0;

    // Convert key to uppercase
    key = key.toUpperCase();

    // Count alphabetic characters
    const letterCount =
        (cipherText.match(/[a-z]/gi) || []).length;

    // Validate the key
    if (!/^[A-Z]+$/.test(key) ||
        key.length !== letterCount) {

        throw new Error(
            "Key must contain exactly one letter for each alphabetic character in the ciphertext."
        );
    }

    // Process every character
    for (let char of cipherText) {

        if (/[a-z]/i.test(char)) {

            // Preserve original letter case
            const isUpperCase =
                char === char.toUpperCase();

            // Convert ciphertext letter to number
            const cipherNumber =
                char.toUpperCase().charCodeAt(0) - 65;

            // Convert key letter to number
            const keyNumber =
                key.charCodeAt(keyIndex) - 65;

            // OTP decryption formula
            const plainNumber =
                (cipherNumber - keyNumber + 26) % 26;

            // Convert number back to letter
            let plainChar =
                String.fromCharCode(plainNumber + 65);

            if (!isUpperCase) {
                plainChar = plainChar.toLowerCase();
            }

            decryptedText += plainChar;

            // Move to next key character
            keyIndex++;

        } else {

            // Preserve spaces, numbers and punctuation
            decryptedText += char;
        }
    }

    return decryptedText;
}
