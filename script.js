let countdownTimer;

function selectGame(gameType, element) {
    document.querySelectorAll('.game-item').forEach(item => item.classList.remove('active'));
    element.classList.add('active');

    const nomFF = document.getElementById('nominal-ff');
    const nomDelta = document.getElementById('nominal-delta');
    const modalIcon = document.querySelector('.mini-icon-game');
    const modalName = document.getElementById('modal-game-name');

    if (gameType === 'ff') {
        nomFF.style.display = 'block';
        nomDelta.style.display = 'none';
        modalIcon.src = "Asset/game-ff.png";
        modalName.innerText = "Free Fire";
        window.currentGame = "free-fire";
    } else if (gameType === 'delta') {
        nomFF.style.display = 'none';
        nomDelta.style.display = 'block';
        modalIcon.src = "Asset/game-delta.png";
        modalName.innerText = "Delta Force";
        window.currentGame = "delta-force";
    }
}

function selectNominal(el) {
    document.querySelectorAll('.nominal-item, .special-card').forEach(item => item.classList.remove('active'));
    el.classList.add('active');
    const price = el.getAttribute('data-price');
    document.querySelectorAll('.price-display').forEach(d => d.innerText = price);
}

function selectPayment(el) {
    document.querySelectorAll('.payment-item').forEach(item => item.classList.remove('active'));
    el.classList.add('active');
}

function processOrder() {
    const id = document.getElementById('player-id').value;
    const nominal = document.querySelector('.nominal-item.active, .special-card.active');
    const payment = document.querySelector('.payment-item.active');

    if (!id || !nominal || !payment) {
        alert("Lengkapi ID, Nominal, dan Metode!");
        return;
    }

    document.getElementById('modal-nominal').innerText = nominal.innerText;
    document.getElementById('modal-harga').innerText = payment.querySelector('.price-display').innerText;
    document.getElementById('modal-metode').innerText = payment.querySelector('img').alt;
    document.getElementById('modal-akun').innerText = id;

    // Reset Modal
    document.getElementById('transfer-instruction').style.display = 'none';
    const btn = document.getElementById('btn-main-action');
    btn.innerText = "Lanjutkan ke Pembayaran";
    btn.onclick = showTransferStep;

    document.getElementById('paymentModal').style.display = 'flex';
    startTimer(300, document.getElementById('timer-display'));
}

function showTransferStep() {
    const method = document.getElementById('modal-metode').innerText.toLowerCase();
    document.getElementById('transfer-instruction').style.display = 'block';
    document.getElementById('dana-box').style.display = method.includes('dana') ? 'block' : 'none';
    document.getElementById('qris-box').style.display = method.includes('dana') ? 'none' : 'block';
    
    const btn = document.getElementById('btn-main-action');
    btn.innerText = "Sudah Transfer (Kirim Bukti)";
    btn.onclick = sendToWA;
}

function sendToWA() {
    const id = document.getElementById('player-id').value;
    const nominal = document.getElementById('modal-nominal').innerText;
    const game = window.currentGame === "delta-force" ? "Delta Force" : "Free Fire";
    const msg = `*KONFIRMASI RIDXZZSTORE*\nGame: ${game}\nID: ${id}\nOrder: ${nominal}`;
    window.open(`https://wa.me/62895351749692?text=${encodeURIComponent(msg)}`, '_blank');
}

function closeModal() {
    document.getElementById('paymentModal').style.display = 'none';
    clearInterval(countdownTimer);
}

function startTimer(duration, display) {
    let timer = duration;
    clearInterval(countdownTimer);
    countdownTimer = setInterval(() => {
        let mins = parseInt(timer / 60, 10);
        let secs = parseInt(timer % 60, 10);
        display.textContent = `Sisa waktu: ${mins < 10 ? "0" + mins : mins}:${secs < 10 ? "0" + secs : secs}`;
        if (--timer < 0) { closeModal(); }
    }, 1000);
}

function cekIdGame() {
    const id = document.getElementById('player-id').value;
    const display = document.getElementById('nickname-display');
    if(!id) return;
    display.style.display = "block";
    display.innerText = "Mengecek...";

    fetch('https://vip-reseller.co.id/api/game-feature', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            'key': 'GPEBNPJP89K21UvWFuhcWtPtvkcktXyywufZyn5MHBSCbLxaCiSIeKNbgu6eb7RB',
            'sign': 'e7svLT7x',
            'type': 'get-nickname',
            'game': window.currentGame || 'free-fire',
            'target': id
        })
    }).then(res => res.json()).then(data => {
        if(data.status) display.innerText = "Nickname: " + data.data;
        else display.innerText = "ID Tidak Ditemukan!";
    });
}