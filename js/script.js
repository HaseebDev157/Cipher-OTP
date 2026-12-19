// ===================================
// CIPHER OTP - PAGE BEHAVIOUR
// Uses generateRandomKey(), encryptMessage() and
// decryptMessage() from encrypt.js and decrypt.js
// ===================================

// ---------- small helpers ----------

const byId = (id) => document.getElementById(id);

// Number of alphabetic characters (A-Z, a-z) in a text
function countLetters(text) {
    return (text.match(/[a-z]/gi) || []).length;
}

// Show a message under a panel. type: "error" or "" (neutral)
function setStatus(element, message, type) {
    element.textContent = message;
    element.className = type ? "status " + type : "status";
}

// Explain what is wrong with a key, or return "" if it is fine
function keyProblem(key, letters, noun) {
    if (key.length === 0) {
        return "Enter a secret key, or generate one.";
    }
    if (!/^[A-Za-z]+$/.test(key)) {
        return "The key can only contain the letters A to Z. Remove spaces, numbers and punctuation.";
    }
    if (key.length !== letters) {
        return "The key has " + key.length + " letters but the " + noun +
            " has " + letters + ". They must match exactly.";
    }
    return "";
}

// Show "Key 5 of 5 letters" and colour it when it matches
function updateCounter(counter, textValue, keyValue) {
    const needed = countLetters(textValue);
    const have = keyValue.trim().length;

    counter.textContent = "Key " + have + " of " + needed + " letters";
    counter.className = "counter";

    if (have > 0 && needed > 0) {
        counter.classList.add(have === needed ? "ok" : "off");
    }
}

// Copy text to the clipboard, with a fallback for older browsers
async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (error) {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        let copied = false;
        try {
            copied = document.execCommand("copy");
        } catch (e) {
            copied = false;
        }
        helper.remove();
        return copied;
    }
}

// Wire a "Copy" button to an output element
function setupCopyButton(button, output) {
    const label = button.textContent;

    button.addEventListener("click", async function () {
        const text = output.textContent;
        if (!text) {
            return;
        }
        const copied = await copyText(text);
        button.textContent = copied ? "Copied" : "Copy failed";
        setTimeout(function () {
            button.textContent = label;
        }, 1600);
    });
}

// Disable a button while its output is empty
function syncButton(button, output) {
    button.disabled = output.textContent.length === 0;
}


// ===================================
// ENCRYPTION PANEL
// ===================================

const plainText = byId("plainText");
const encryptionKey = byId("encryptionKey");
const generateKeyBtn = byId("generateKeyBtn");
const encryptBtn = byId("encryptBtn");
const encryptedOutput = byId("encryptedOutput");
const encStatus = byId("encStatus");
const encCounter = byId("encCounter");
const copyCipherBtn = byId("copyCipherBtn");
const sendToDecryptBtn = byId("sendToDecryptBtn");

function refreshEncCounter() {
    updateCounter(encCounter, plainText.value, encryptionKey.value);
}

plainText.addEventListener("input", refreshEncCounter);
encryptionKey.addEventListener("input", refreshEncCounter);

// Generate random key button
generateKeyBtn.addEventListener("click", function () {

    const letterCount = countLetters(plainText.value);

    if (letterCount === 0) {
        setStatus(encStatus, "Enter a message with at least one letter first. The key length depends on it.", "error");
        plainText.focus();
        return;
    }

    encryptionKey.value = generateRandomKey(letterCount);
    refreshEncCounter();

    setStatus(encStatus, "Generated a " + letterCount + "-letter key. Use it for this message only.", "");
});

// Encryption button
encryptBtn.addEventListener("click", function () {

    const message = plainText.value;
    const key = encryptionKey.value.trim();
    const letters = countLetters(message);

    try {

        if (message.length === 0) {
            throw new Error("Enter a message to encrypt.");
        }

        if (letters === 0) {
            throw new Error("The message needs at least one letter (A to Z).");
        }

        const problem = keyProblem(key, letters, "message");
        if (problem) {
            throw new Error(problem);
        }

        encryptedOutput.textContent = encryptMessage(message, key);
        setStatus(encStatus, "Message encrypted.", "");

    } catch (error) {

        encryptedOutput.textContent = "";
        setStatus(encStatus, error.message, "error");

    }

    syncButton(copyCipherBtn, encryptedOutput);
    syncButton(sendToDecryptBtn, encryptedOutput);
});

setupCopyButton(copyCipherBtn, encryptedOutput);
syncButton(copyCipherBtn, encryptedOutput);
syncButton(sendToDecryptBtn, encryptedOutput);


// ===================================
// DECRYPTION PANEL
// ===================================

const cipherTextInput = byId("cipherText");
const decryptionKeyInput = byId("decryptionKey");
const decryptBtn = byId("decryptBtn");
const decryptedOutput = byId("decryptedOutput");
const decStatus = byId("decStatus");
const decCounter = byId("decCounter");
const copyPlainBtn = byId("copyPlainBtn");

function refreshDecCounter() {
    updateCounter(decCounter, cipherTextInput.value, decryptionKeyInput.value);
}

cipherTextInput.addEventListener("input", refreshDecCounter);
decryptionKeyInput.addEventListener("input", refreshDecCounter);

// Decryption button event
decryptBtn.addEventListener("click", function () {

    const message = cipherTextInput.value;
    const key = decryptionKeyInput.value.trim();
    const letters = countLetters(message);

    try {

        if (message.length === 0) {
            throw new Error("Enter the ciphertext to decrypt.");
        }

        if (letters === 0) {
            throw new Error("The ciphertext needs at least one letter (A to Z).");
        }

        const problem = keyProblem(key, letters, "ciphertext");
        if (problem) {
            throw new Error(problem);
        }

        decryptedOutput.textContent = decryptMessage(message, key);
        setStatus(decStatus, "Message decrypted.", "");

    } catch (error) {

        decryptedOutput.textContent = "";
        setStatus(decStatus, error.message, "error");

    }

    syncButton(copyPlainBtn, decryptedOutput);
});

setupCopyButton(copyPlainBtn, decryptedOutput);
syncButton(copyPlainBtn, decryptedOutput);

// "Use in decrypt": move the ciphertext and key across
sendToDecryptBtn.addEventListener("click", function () {

    const key = encryptionKey.value.trim();

    if (!encryptedOutput.textContent || !key) {
        return;
    }

    cipherTextInput.value = encryptedOutput.textContent;
    decryptionKeyInput.value = key;
    decryptedOutput.textContent = "";
    syncButton(copyPlainBtn, decryptedOutput);
    refreshDecCounter();

    setStatus(decStatus, "Ciphertext and key added. Press Decrypt message.", "");

    byId("decryption").scrollIntoView({ behavior: "smooth", block: "start" });
    decryptBtn.focus({ preventScroll: true });
});


// ===================================
// OTP ALGORITHM DEMONSTRATION
// ===================================

const demoBtn = byId("demoBtn");
const demoExampleBtn = byId("demoExampleBtn");
const demoPlainText = byId("demoPlainText");
const demoKey = byId("demoKey");
const demoOutput = byId("demoOutput");

function showDemoNotice(message) {
    demoOutput.innerHTML = "";
    const notice = document.createElement("p");
    notice.className = "notice";
    notice.textContent = message;
    demoOutput.appendChild(notice);
}

function runDemo() {

    const message = demoPlainText.value;
    const key = demoKey.value.trim().toUpperCase();
    const letterCount = countLetters(message);

    if (letterCount === 0) {
        showDemoNotice("Enter a message with at least one letter, for example HELLO.");
        return;
    }

    const problem = keyProblem(key, letterCount, "message");
    if (problem) {
        showDemoNotice(problem);
        return;
    }

    let rows = "";
    let plainLetters = "";
    let cipherLetters = "";
    let keyIndex = 0;

    for (const char of message) {

        if (/[a-z]/i.test(char)) {

            const p = char.toUpperCase().charCodeAt(0) - 65;
            const k = key.charCodeAt(keyIndex) - 65;
            const sum = p + k;
            const c = sum % 26;
            const result = String.fromCharCode(c + 65);

            plainLetters += char.toUpperCase();
            cipherLetters += result;

            rows += `
                <tr>
                    <td class="t-plain">${char.toUpperCase()}</td>
                    <td>${p}</td>
                    <td class="t-key">${key[keyIndex]}</td>
                    <td>${k}</td>
                    <td>${p} + ${k} = ${sum}</td>
                    <td>${c}</td>
                    <td class="t-cipher">${result}</td>
                </tr>
            `;

            keyIndex++;
        }
    }

    const skipped = message.length !== letterCount
        ? `<p class="tape-note">Spaces, numbers and punctuation are skipped in this table.</p>`
        : "";

    demoOutput.innerHTML = `
        <div class="tape">
            <div>
                <span class="tape-label">Plaintext</span>
                <span class="tape-text c-plain">${plainLetters}</span>
            </div>
            <div>
                <span class="tape-label">Key</span>
                <span class="tape-text c-key">${key}</span>
            </div>
            <div>
                <span class="tape-label">Ciphertext</span>
                <span class="tape-text c-cipher">${cipherLetters}</span>
            </div>
            ${skipped}
        </div>

        <div class="table-scroll">
            <table class="steps">
                <thead>
                    <tr>
                        <th class="t-plain">Plain</th>
                        <th>P</th>
                        <th class="t-key">Key</th>
                        <th>K</th>
                        <th>P + K</th>
                        <th>mod 26</th>
                        <th class="t-cipher">Cipher</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>
    `;
}

demoBtn.addEventListener("click", runDemo);

demoExampleBtn.addEventListener("click", function () {
    demoPlainText.value = "HELLO";
    demoKey.value = "XMCKL";
    runDemo();
});


// ===================================
// NAVIGATION
// ===================================

const siteNav = byId("siteNav");
const navToggle = byId("navToggle");
const moreMenu = byId("moreMenu");
const moreBtn = byId("moreBtn");

function closeMenus() {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    moreMenu.classList.remove("open");
    moreBtn.setAttribute("aria-expanded", "false");
}

// Mobile menu button
navToggle.addEventListener("click", function () {
    const open = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
});

// "More" dropdown
moreBtn.addEventListener("click", function () {
    const open = moreMenu.classList.toggle("open");
    moreBtn.setAttribute("aria-expanded", String(open));
});

// Close menus after choosing a link, clicking elsewhere, or pressing Escape
siteNav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
        closeMenus();
    }
});

document.addEventListener("click", function (event) {
    if (!siteNav.contains(event.target)) {
        closeMenus();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMenus();
    }
});

// Highlight the nav link for the section being read
const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
const watched = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

function markActive(id) {
    navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + id);
    });
    moreMenu.classList.toggle("active", !!moreMenu.querySelector("a.active"));
}

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                markActive(entry.target.id);
            }
        });
    }, { rootMargin: "-40% 0px -55% 0px" });

    watched.forEach(function (section) { observer.observe(section); });
}
