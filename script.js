const input = document.getElementById("gorev");
const ekle = document.getElementById("ekle");
const todoList = document.getElementById("todoList");
const temizle = document.getElementById("temizle");
let gorevler = JSON.parse(localStorage.getItem("gorevler")) || [];

// Görevleri ekrana gösteren fonksiyon
function listeyiGoster() {

    todoList.innerHTML = "";

    if (gorevler.length === 0) {
        todoList.innerHTML = "<li class='bos'>Henüz görev yok</li>";
        return;
    }

    gorevler.forEach(function (gorev, index) {

        const newLi = document.createElement("li");

        const tamamla = document.createElement("button");
        tamamla.classList.add("tamamla");
        tamamla.textContent = "✔";

        newLi.appendChild(tamamla);
        newLi.appendChild(document.createTextNode(gorev.metin));

        const sil = document.createElement("button");
        sil.textContent = "Sil";

        newLi.appendChild(sil);
        todoList.appendChild(newLi);

        if (gorev.tamamlandi) {
        tamamla.classList.add("tamamlandi");
        newLi.style.textDecoration = "line-through";
        }

        tamamla.addEventListener("click", function () {
            gorevler[index].tamamlandi = !gorevler[index].tamamlandi;
            localStorage.setItem("gorevler", JSON.stringify(gorevler));
            listeyiGoster();
        });

        sil.addEventListener("click", function () {
            gorevler.splice(index, 1);
            localStorage.setItem("gorevler", JSON.stringify(gorevler));
            listeyiGoster();
        });

    });
}

// Yeni görev ekleme
function gorevEkle() {

    const deger = input.value.trim();

    if (deger === "") return;

    // SADECE TEK PUSH — obje olarak ekleniyor
    gorevler.push({ metin: deger, tamamlandi: false });

    localStorage.setItem("gorevler", JSON.stringify(gorevler));

    input.value = "";

    listeyiGoster();
}

// Ekle butonu
ekle.addEventListener("click", function () {
    gorevEkle();
});
temizle.addEventListener("click", function () {
    gorevler = [];
    localStorage.setItem("gorevler", JSON.stringify(gorevler));
    listeyiGoster();
});

// Enter
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        gorevEkle();
    }
});

// Sayfa açıldığında kayıtlı görevleri göster
listeyiGoster();