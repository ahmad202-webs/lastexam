import {getData} from "./dom.js"

let API = "https://687f27d3efe65e5200888b47.mockapi.io/internetmagazin";

async function get() {
    let res = await fetch(API);
    let order = await res.json();
    getData(order);
}

async function filterbtn(value) {
    let res;
    if (value == "All") {
        res = await fetch(API);
    }
    else {
        res = await fetch(`${API}?category=${value}`);
    }
    let affil = await res.json();

    getData(affil);
}


async function searchfunc(value) {
    let respon;
    respon = await fetch(`${API}?name=${value}`)

    let or = await respon.json();

    getData(or);
}



export{get,filterbtn,searchfunc}