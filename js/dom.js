import { get, filterbtn, searchfunc } from "./api.js";

let box = document.querySelector(".box");
let btnsfilter = document.querySelectorAll(".btns");
let search = document.querySelector(".search");
let dialog1 = document.querySelector(".dialog1");
let container = document.querySelector(".container");

let divdialog = document.querySelector(".divdialog");
let imgindialog = document.querySelector(".imgindialog");
let nameindialog = document.querySelector(".nameindialog");
let priceindialog = document.querySelector(".priceindialog");
let hmname = document.querySelector(".hmname");
let btncloseindialog = document.querySelector(".btncloseindialog");

let mag = document.querySelector(".mag"); // Cart icon

let dialogmagazin = document.querySelector(".dialogmagazin"); // Cart dialog
let imgmag = document.querySelector(".imgmag");
let namemag = document.querySelector(".namemag");
let pricemag = document.querySelector(".pricemag");
let plus = document.querySelector(".plus");
let cnt = document.querySelector(".cnt");
let minus = document.querySelector(".minus");

let cart = [];

search.oninput = () => {
  searchfunc(search.value);
};

function getData(order) {
  box.innerHTML = "";
  order.forEach((elem) => {
    let div = document.createElement("div");
    let divone = document.createElement("div");
    let img = document.createElement("img");
    let name = document.createElement("p");
    let price = document.createElement("p");

    img.src = elem.img;
    name.innerHTML = elem.name;
    price.innerHTML = elem.price;

    divone.append(img, name, price);
    div.append(divone);
    box.append(div);

    img.style.width = "300px";
    img.style.height = "250px";
    img.style.cursor = "pointer";

    name.style.textAlign = "center";
    name.style.color = "#00000061";

    price.style.textAlign = "center";

    img.onclick = () => {
      container.style.display = "none";
      imgindialog.src = elem.img;
      nameindialog.innerHTML = elem.name;
      priceindialog.innerHTML = elem.price;
      hmname.innerHTML = elem.name;
      imgindialog.style.height = "400px";
      imgindialog.style.width = "500px";
      imgindialog.style.marginLeft = "300px";
      divdialog.style.display = "flex";
      divdialog.style.gap = "150px";
      divdialog.style.marginTop = "50px";
      priceindialog.style.color = "#235275";
      dialog1.showModal();

      let btnaddtocart = document.querySelector(".btnindialog");
      btnaddtocart.onclick = () => {
        cart.push(elem);
        console.log(cart); 
      };


      btncloseindialog.onclick = () => {
        dialog1.close();
        container.style.display = "flex";
      };
    };
  });

  btnsfilter.forEach((btn) => {
    btn.onclick = () => {
      filterbtn(btn.value);
    };
  });
}


mag.onclick = () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  dialogmagazin.innerHTML = "<h2>Your Bag</h2>"; 

  cart.forEach((item) => {
    let div = document.createElement("div");
    let img = document.createElement("img");
    let name = document.createElement("p");
    let price = document.createElement("p");
    let div2 = document.createElement("div");
    let btnclose = document.createElement("button");
    let divbtn = document.createElement("div");

 
    btnclose.innerHTML = `<i class="fa-solid fa-circle-xmark"></i>`;
    img.src = item.img;
    name.innerHTML = item.name;
    price.innerHTML = item.price;

    divbtn.append(btnclose)
    div2.append(name,price)
    div.append(img, div2);
    dialogmagazin.append(divbtn, div);

    img.style.width = "100px";
    img.style.height = "100px";
    img.style.marginRight = "10px";
    div.style.display = "flex";
    div.style.alignItems = "center";
    div.style.marginBottom = "10px";
    
  });

  dialogmagazin.showModal();
};

export { getData };
