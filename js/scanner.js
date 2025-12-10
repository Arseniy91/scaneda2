Quagga.onDetected(function (data) {
    const barcode = data.codeResult.code;
    console.log("Штрих-код:", barcode);

    fetch("data/products.json")
        .then(res => res.json())
        .then(products => {
            const product = products.find(p => p.barcode === barcode);
            if (!product) {
                alert("❌ Продукт не найден");
                return;
            }

            const now = new Date();
            const expiry = new Date(product.expiryDate);
            const isExpired = expiry < now;

            let message = `🧾 ${product.name}\n`;
            message += isExpired ? "⚠️ Просрочен\n" : "✅ Срок годности в норме\n";
            message += product.allergens.length > 0
                ? `🚫 Аллергены: ${product.allergens.join(", ")}\n`
                : "🌿 Безопасен для аллергиков\n";
            message += product.restrictions.diabetic
                ? "🚫 Не рекомендуется диабетикам"
                : "✅ Можно диабетикам";

            alert(message);

            let scanned = JSON.parse(localStorage.getItem("scannedProducts")) || [];
            scanned.push(product);
            localStorage.setItem("scannedProducts", JSON.stringify(scanned));
        })
        .catch(err => console.error("Ошибка:", err));

    Quagga.stop();
});

const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const overlay = document.getElementById('overlay');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  menu.classList.toggle('open');
  overlay.classList.toggle('show');
});

overlay.addEventListener('click', () => {
  burger.classList.remove('active');
  menu.classList.remove('open');
  overlay.classList.remove('show');
});

