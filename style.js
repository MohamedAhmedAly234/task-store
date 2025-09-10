let product = {
    name: {
        first: "Product",
        last: "1"
    },
    price: {
        price:140
    },
};
document.writeln(product.name.first);
document.writeln(product.name.last);
document.writeln("<br>")
document.writeln(product.price.price)
let product2 = {
    name: {
        first: "Product",
        last: "2"
    },
    price: {
        price:125
    },
};
document.writeln("<br>")
document.writeln(product2.name.first);
document.writeln(product2.name.last);
document.writeln("<br>")
document.writeln(product2.price.price)
let product3 = {
    name: {
        first: "Product",
        last: "3"
    },
    price: {
        price:100
    },
};
document.writeln("<br>")
document.writeln(product3.name.first);
document.writeln(product3.name.last);
document.writeln("<br>")
document.writeln(product3.price.price)
document.writeln("<br>")
let total = ("Total = 365")
document.writeln(total)
document.writeln("<br>")
let totalA = ("After Discount = 330")
document.writeln(totalA)
document.writeln("<br>")
function myFunction() {
  document.getElementById("demo").innerHTML = "Your request has been executed";
}