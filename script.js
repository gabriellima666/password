const passwordInput = document.getElementById('passwordInput');
const rulesContainer = document.getElementById('rulesContainer');
const charCountDisplay = document.querySelector('.char-count');

// Game State
let activeRules = [];
let highestRuleIndex = -1; // Index of the last rule currently shown

// Rules Definition
const rules = [
    {
        id: 1,
        text: "Sua senha deve ter pelo menos 5 caracteres.",
        validator: (pw) => pw.length >= 5
    },
    {
        id: 2,
        text: "Sua senha deve incluir um número.",
        validator: (pw) => /\d/.test(pw)
    },
    {
        id: 3,
        text: "Sua senha deve incluir uma letra maiúscula.",
        validator: (pw) => /[A-Z]/.test(pw)
    },
    {
        id: 4,
        text: "Sua senha deve incluir um caractere especial.",
        validator: (pw) => /[!@#$%^&*(),.?":{}|<>]/.test(pw)
    },
    {
        id: 5,
        text: "A soma dos dígitos na senha deve ser igual a 25.",
        validator: (pw) => {
            const digits = pw.match(/\d/g);
            if (!digits) return false;
            const sum = digits.reduce((acc, curr) => acc + parseInt(curr), 0);
            return sum === 25;
        }
    },
    {
        id: 6,
        text: "Sua senha deve conter um dos meses do ano.",
        validator: (pw) => {
            const months = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
            const lowerPw = pw.toLowerCase();
            return months.some(month => lowerPw.includes(month));
        }
    },
    {
        id: 7,
        text: "Sua senha deve conter um algarismo romano.",
        validator: (pw) => /[IVXLCDM]/.test(pw)
    },
    {
        id: 8,
        text: "Sua senha deve conter o nome do Educador.",
        validator: (pw) => /gabriel/i.test(pw)
    },
    {
        id: 9,
        text: "A senha deve conter pelo menos 3 vogais.",
        validator: (pw) => (pw.match(/[aeiou]/gi) || []).length >= 3
    },
    {
        id: 10,
        text: "Este é o fim... por enquanto. A senha deve ter exatamente 0 caracteres?",
        validator: (pw) => false // Impossible rule just for fun ending or we can make it a specific length
    }
];

// Modify Rule 10 to be winnable
rules[9] = {
    id: 10,
    text: "A senha deve ter o comprimento de um número primo.",
    validator: (pw) => {
        const n = pw.length;
        if (n <= 1) return false;
        for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i === 0) return false;
        }
        return true;
    }
};


function initGame() {
    // Show first rule immediately
    addNextRule();
    updateUI();
}

function addNextRule() {
    if (highestRuleIndex < rules.length - 1) {
        highestRuleIndex++;
        const rule = rules[highestRuleIndex];

        // Create HTML element for the rule
        const ruleEl = document.createElement('div');
        ruleEl.classList.add('rule-card', 'invalid');
        ruleEl.id = `rule-${rule.id}`;
        ruleEl.innerHTML = `
            <div class="main-content" style="flex-grow: 1;">
                <div class="rule-number">Regra ${rule.id}</div>
                <div class="rule-text">${rule.text}</div>
            </div>
            <div class="icon-box">
                <i class="ph ph-x"></i>
            </div>
        `;

        // Insert at the top of the list (which is visually the bottom if using column-reverse? No, let's put new rules at the top closest to input)
        // Actually, in the original game, rules stack down. But we want the user to see the "new" failure immediately.
        // Let's prepend it so it appears at the top.
        rulesContainer.prepend(ruleEl);
    }
}

function updateUI() {
    const currentPassword = passwordInput.value;
    charCountDisplay.textContent = currentPassword.length;

    let allRulesPassed = true;

    // Check all currently active rules (from 0 to highestRuleIndex)
    for (let i = 0; i <= highestRuleIndex; i++) {
        const rule = rules[i];
        const isPassed = rule.validator(currentPassword);
        const ruleEl = document.getElementById(`rule-${rule.id}`);
        const iconEl = ruleEl.querySelector('.icon-box i');

        if (isPassed) {
            ruleEl.classList.remove('invalid');
            ruleEl.classList.add('valid');
            iconEl.classList.remove('ph-x');
            iconEl.classList.add('ph-check');
        } else {
            ruleEl.classList.remove('valid');
            ruleEl.classList.add('invalid');
            iconEl.classList.remove('ph-check');
            iconEl.classList.add('ph-x');
            allRulesPassed = false;
        }
    }

    // If all current rules are passed, reveal the next one
    if (allRulesPassed && highestRuleIndex < rules.length - 1) {
        addNextRule();
        // Check again immediately so the new rule validation runs right away
        updateUI();
    }

    // Win Condition?
    if (allRulesPassed && highestRuleIndex === rules.length - 1) {
        // Maybe show victory confetti or message?
        // For now, just let it be all green.
    }
}

passwordInput.addEventListener('input', updateUI);

initGame();
