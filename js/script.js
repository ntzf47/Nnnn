// กำหนดวันครบรอบ (ปรับเปลี่ยนให้เป็นวันครบรอบของคุณ)
const anniversaryMonth = 5; // 5 = มิถุนายน (เดือนเริ่มจาก 0 = ม.ค.)
const anniversaryDay = 20;

function getNextAnniversary() {
    const now = new Date();
    let next = new Date(now.getFullYear(), anniversaryMonth, anniversaryDay);

    if (now > next) {
        next.setFullYear(now.getFullYear() + 1); // ถ้าเลยไปแล้วเลื่อนไปปีหน้า
    }
    return next;
}

function updateTimer() {
    const now = new Date();
    const anniversaryDate = getNextAnniversary();
    const timeDifference = anniversaryDate - now;

    if (timeDifference <= 0) {
        document.getElementById('timer').innerHTML = "วันครบรอบมาถึงแล้ว!";
        return;
    }

    const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

    document.getElementById('timer').innerHTML =
        `${days} วัน ${hours} ชั่วโมง ${minutes} นาที ${seconds} วินาที`;
}

// อัปเดตทุก 1 วิ
setInterval(updateTimer, 1000);
updateTimer();