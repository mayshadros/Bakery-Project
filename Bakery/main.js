document.addEventListener("DOMContentLoaded", function () {
  var btns = document.querySelectorAll(".filter-btn");
  var items = document.querySelectorAll(".menu-item");

  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () {
      var cat = this.dataset.category;

      for (var j = 0; j < btns.length; j++) {
        btns[j].classList.remove("active");
      }
      this.classList.add("active");

      for (var k = 0; k < items.length; k++) {
        if (cat === "all" || items[k].dataset.category === cat) {
          items[k].classList.remove("is-hidden");
        } else {
          items[k].classList.add("is-hidden");
        }
      }
    });
  }

 var form = document.getElementById("orderForm");
  var select = document.getElementById("itemSelect");
  var qty = document.getElementById("qtyInput");
  var total = document.getElementById("orderTotal");

  if (form && select && qty && total) {
    function calc() {
      var price = parseFloat(select.selectedOptions[0].dataset.price || 0);
      var count = Math.max(1, qty.value || 1);
      total.textContent = "$" + (price * count).toFixed(2);
    }

    calc();
    select.addEventListener("change", calc);
    qty.addEventListener("input", calc);
  }
});