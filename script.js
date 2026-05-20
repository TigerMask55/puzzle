const quizData = [
    {
        question: "독점규제 및 공정거래에 관한 법률(공정거래법)의 궁극적인 목적으로 가장 적절한 것은?",
        options: [
            "중소기업의 무조건적인 보호",
            "대기업의 경제력 집중 억제 및 소비자의 권익 보호",
            "기업 간의 과도한 경쟁 방지",
            "정부의 시장 가격 직접 통제"
        ],
        correct: 1,
        explanation: "공정거래법은 공정하고 자유로운 경쟁을 촉진함으로써 소비자를 보호하고 국민경제의 균형 있는 발전을 도모하는 것을 목적으로 합니다."
    },
    {
        question: "다음 중 공정거래법상 '부당한 공동행위(카르텔)'에 해당하지 않는 것은?",
        options: [
            "경쟁 사업자들이 모여 가격 인상 시기와 폭을 합의하는 행위",
            "입찰에서 낙찰자와 투찰 가격을 사전에 정하는 행위",
            "기업이 연구개발(R&D)을 위해 경쟁사와 기술 제휴를 맺는 행위",
            "시장을 분할하여 서로의 영업 구역을 침범하지 않기로 합의하는 행위"
        ],
        correct: 2,
        explanation: "순수한 기술 제휴나 연구개발 공동행위는 경쟁 제한성이 낮고 산업 발전에 기여하는 경우 부당한 공동행위에서 제외될 수 있습니다."
    },
    {
        question: "'시장지배적 사업자'의 남용행위 유형으로 볼 수 없는 것은?",
        options: [
            "정당한 이유 없이 상품의 판매를 조절하여 가격을 상승시키는 행위",
            "새로운 경쟁사업자의 참가를 부당하게 방해하는 행위",
            "부당하게 경쟁사업자를 배제하기 위하여 거래하는 행위",
            "단순히 시장 점유율이 50%를 초과하는 상태 그 자체"
        ],
        correct: 3,
        explanation: "시장지배적 지위 자체는 불법이 아니며, 그 지위를 '남용'하여 경쟁을 제한하는 행위가 금지됩니다."
    },
    {
        question: "공정거래법상 '불공정거래행위' 중 '거래거절'에 대한 설명으로 옳은 것은?",
        options: [
            "사업자는 어떠한 경우에도 거래 상대방을 자유롭게 선택할 수 없다.",
            "부당하게 특정 사업자와의 거래를 거절하거나 중단하는 행위는 금지된다.",
            "모든 거래 거절은 그 자체로 위법하다.",
            "거래 거절은 시장지배적 사업자에게만 적용되는 규정이다."
        ],
        correct: 1,
        explanation: "부당하게 특정 사업자와의 거래를 거절하여 경쟁을 제한하거나 불이익을 주는 행위는 불공정거래행위로 금지됩니다."
    },
    {
        question: "'약관의 규제에 관한 법률'의 내용으로 가장 적절한 것은?",
        options: [
            "약관은 고객에 따라 다르게 해석하는 것이 원칙이다.",
            "약관의 뜻이 명백하지 아니한 경우에는 고객에게 유리하게 해석되어야 한다.",
            "사업자는 약관의 내용을 고객이 알 수 있도록 설명할 의무가 전혀 없다.",
            "불공정한 약관 조항도 계약이 체결되면 무조건 유효하다."
        ],
        correct: 1,
        explanation: "약관의 뜻이 명백하지 않은 조항은 고객에게 유리하게 해석해야 한다는 '작성자 불이익의 원칙'이 적용됩니다."
    },
    {
        question: "다음 중 '재판매가격유지행위'가 예외적으로 허용될 수 있는 경우가 아닌 것은?",
        options: [
            "저작물법에 따른 출판물(도서)의 경우",
            "공정거래위원회가 미리 지정한 상품인 경우",
            "상품의 품질 저하를 막기 위해 필요한 경우",
            "단순히 대리점의 이익을 보장해주기 위한 경우"
        ],
        correct: 3,
        explanation: "순수하게 유통업자의 마진을 보장하기 위한 재판매가격유지행위는 금지됩니다."
    },
    {
        question: "공정거래법상 '기업결합' 신고 대상에 대한 설명으로 옳은 것은?",
        options: [
            "모든 기업결합은 규모와 상관없이 무조건 사전에 신고해야 한다.",
            "일정 규모 이상의 자산총액 또는 매출액을 가진 기업이 결합할 때 신고 의무가 발생한다.",
            "기업결합은 시장 경쟁을 제한하더라도 항상 허용된다.",
            "주식 취득은 기업결합의 유형에 해당하지 않는다."
        ],
        correct: 1,
        explanation: "공정거래법은 일정 규모(자산 또는 매출액) 이상의 기업이 결합할 때 경쟁 제한성 여부를 심사하기 위해 신고하도록 규정하고 있습니다."
    },
    {
        question: "공정거래법상 '부당한 지원행위(일감 몰아주기 등)'를 금지하는 주된 이유는?",
        options: [
            "대기업 집단의 규모 확장을 원천적으로 봉쇄하기 위해",
            "지원을 받는 기업이 속한 시장에서 공정한 경쟁을 저해할 우려가 있기 때문",
            "모든 내부 거래는 비효율적이기 때문",
            "중소기업의 납품 단가를 인하하기 위해"
        ],
        correct: 1,
        explanation: "부당한 지원행위는 지원을 받는 계열사가 속한 시장에서 공정한 경쟁 질서를 저해하기 때문에 금지됩니다."
    },
    {
        question: "공정거래법상 사업자단체가 소속 사업자의 활동을 부당하게 제한하는 행위에 해당하지 않는 것은?",
        options: [
            "협회가 회원사들에게 일괄적으로 가격을 정해주고 이를 준수하도록 하는 행위",
            "협회가 특정 사업자와의 거래를 중단하도록 회원사들에게 강제하는 행위",
            "협회가 회원사들의 권익 향상을 위해 정부에 정책 건의를 하는 행위",
            "협회가 신규 사업자의 시장 진입을 가로막는 행위"
        ],
        correct: 2,
        explanation: "정당한 정책 건의나 권익 향상 활동은 사업자단체의 정상적인 활동으로 금지되지 않습니다."
    },
    {
        question: "공정거래위원회의 조치 중 행정처분에 해당하지 않는 것은?",
        options: [
            "위반행위의 중지를 명하는 시정명령",
            "법 위반 사실의 공표명령",
            "법 위반 행위에 대한 과징금 부과",
            "위반 행위자에 대한 징역형 선고"
        ],
        correct: 3,
        explanation: "징역형이나 벌금 등 형벌은 법원이 선고하며, 공정거래위원회는 시정명령, 과징금 등 행정처분을 내립니다."
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;
let answered = false;
const wrongAnswers = [];

// DOM Elements
const quizCard = document.getElementById('quiz-card');
const resultCard = document.getElementById('result-card');
const qNumber = document.getElementById('q-number');
const qText = document.getElementById('q-text');
const optionsContainer = document.getElementById('options-container');
const feedbackContainer = document.getElementById('feedback-container');
const feedbackTitle = document.getElementById('feedback-title');
const feedbackExplanation = document.getElementById('feedback-explanation');
const nextBtn = document.getElementById('next-btn');
const progressText = document.getElementById('progress-text');
const scoreText = document.getElementById('score-text');
const progressFill = document.getElementById('progress-fill');
const finalScore = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');
const wrongAnswersContainer = document.getElementById('wrong-answers-container');
const restartBtn = document.getElementById('restart-btn');

function initQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    wrongAnswers.length = 0;
    quizCard.classList.remove('hidden');
    resultCard.classList.add('hidden');
    showQuestion();
}

function showQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    
    // Reset state
    selectedOption = null;
    answered = false;
    feedbackContainer.classList.add('hidden');
    feedbackContainer.classList.remove('correct-style', 'incorrect-style');
    nextBtn.classList.add('hidden');
    
    // Update UI
    qNumber.textContent = `Q ${String(currentQuestionIndex + 1).padStart(2, '0')}.`;
    qText.textContent = currentQuestion.question;
    
    // Update Progress
    progressText.textContent = `문항 ${currentQuestionIndex + 1} / ${quizData.length}`;
    scoreText.textContent = `점수: ${score * 10}점`;
    progressFill.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;
    
    // Generate Options
    optionsContainer.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = `${index + 1}. ${option}`;
        button.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(button);
    });
}

function selectOption(index) {
    if (answered) return;
    
    const currentQuestion = quizData[currentQuestionIndex];
    selectedOption = index;
    answered = true;
    
    const optionButtons = optionsContainer.querySelectorAll('.option-btn');
    
    // Disable all buttons
    optionButtons.forEach(btn => btn.disabled = true);
    
    if (index === currentQuestion.correct) {
        // Correct
        score++;
        optionButtons[index].classList.add('correct');
        feedbackContainer.classList.add('correct-style');
        feedbackTitle.textContent = "정답입니다!";
    } else {
        // Incorrect
        optionButtons[index].classList.add('incorrect');
        optionButtons[currentQuestion.correct].classList.add('correct'); // Show correct answer
        feedbackContainer.classList.add('incorrect-style');
        feedbackTitle.textContent = "오답입니다.";
        
        // Save to wrong answers
        wrongAnswers.push({
            question: currentQuestion.question,
            correctAnswer: currentQuestion.options[currentQuestion.correct],
            explanation: currentQuestion.explanation
        });
    }
    
    feedbackExplanation.textContent = currentQuestion.explanation;
    feedbackContainer.classList.remove('hidden');
    nextBtn.classList.remove('hidden');
    
    scoreText.textContent = `점수: ${score * 10}점`;
}

function showResults() {
    quizCard.classList.add('hidden');
    resultCard.classList.remove('hidden');
    
    finalScore.textContent = score * 10;
    
    if (score === 10) {
        resultMessage.textContent = "완벽합니다! 공정거래법 마스터이시군요!";
    } else if (score >= 7) {
        resultMessage.textContent = "훌륭한 성적입니다! 조금만 더 하면 완벽해요.";
    } else if (score >= 4) {
        resultMessage.textContent = "아쉽네요. 해설을 읽고 다시 도전해보세요.";
    } else {
        resultMessage.textContent = "기초부터 다시 학습이 필요해 보입니다.";
    }
    
    // Render wrong answers
    wrongAnswersContainer.innerHTML = '';
    if (wrongAnswers.length === 0) {
        wrongAnswersContainer.innerHTML = '<p style="color: var(--text-secondary); text-align: center;">틀린 문항이 없습니다. 완벽해요!</p>';
    } else {
        wrongAnswers.forEach(item => {
            const div = document.createElement('div');
            div.classList.add('wrong-item');
            div.innerHTML = `
                <h4>${item.question}</h4>
                <p style="color: var(--success-color); margin-bottom: 0.25rem;">정답: ${item.correctAnswer}</p>
                <p>${item.explanation}</p>
            `;
            wrongAnswersContainer.appendChild(div);
        });
    }
}

// Event Listeners
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showResults();
    }
});

restartBtn.addEventListener('click', initQuiz);

// Start the quiz
initQuiz();
