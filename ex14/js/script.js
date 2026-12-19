const wonders = [
    {
        id: 1,
        name: "Vịnh Hạ Long",
        image: "images/1-vinh-ha-long.jpg",
        alt: "Toàn cảnh bãi biển và hàng dừa tại Vịnh Hạ Long",
        description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
    },
    {
        id: 2,
        name: "Hang Sơn Đoòng",
        image: "images/2-son-doong.jpg",
        alt: "Khối thạch nhũ và thảm thực vật bên trong Hang Sơn Đoòng",
        description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
    },
    {
        id: 3,
        name: "Thác Bản Giốc",
        image: "images/3-thac-ban-gioc.jpg",
        alt: "Dòng nước trắng xóa đổ xuống tại Thác Bản Giốc",
        description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
    },
    {
        id: 4,
        name: "Fansipan",
        image: "images/4-fansipan.jpg",
        alt: "Biển mây bồng bềnh nhìn từ đỉnh núi Fansipan",
        description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
    },
    {
        id: 5,
        name: "Đồng bằng sông Cửu Long",
        image: "images/5-mekong.jpg",
        alt: "Cảnh sinh hoạt giao thương trên sông nước Đồng bằng sông Cửu Long",
        description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
    },
    {
        id: 6,
        name: "Động Phong Nha",
        image: "images/6-phong-nha.jpg",
        alt: "Hệ thống thạch nhũ lung linh ánh đèn trong Động Phong Nha",
        description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
    }
];

function createWonderCard(wonder) {
    const article = document.createElement("article");
    article.className = "wonder-card";

    const img = document.createElement("img");
    img.src = wonder.image;
    img.alt = wonder.alt;
    img.width = 320;
    img.height = 150;
   if (wonder.id > 3) {
        img.loading = "lazy";
    }

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h2");
    title.textContent = `${wonder.id}. ${wonder.name}`;

    const desc = document.createElement("p");
    desc.textContent = wonder.description;

    body.appendChild(title);
    body.appendChild(desc);
    article.appendChild(img);
    article.appendChild(body);

    return article;
}

function renderWonders(list) {
    const gridContainer = document.getElementById("wonders-grid");
    if (!gridContainer) return;

    const fragment = document.createDocumentFragment();
    list.forEach(function (wonder) {
        fragment.appendChild(createWonderCard(wonder));
    });

    gridContainer.innerHTML = "";
    gridContainer.appendChild(fragment);
}

document.addEventListener("DOMContentLoaded", function () {
    renderWonders(wonders);
});