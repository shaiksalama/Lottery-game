const pickNumberBtn = document.getElementById("pickNumberBtn");
const resultBtn = document.getElementById("result");
const lotteryContainerSheet = document.getElementById("lotteryContainerSheet");
const tickTap =new Audio(`tap.wav`);
const tickCompleted =new Audio(`gamecompleted.wav`);

const gifts = [
  "₹100 Cash",
  "Toy Car",
  "Chocolate Box",
  "₹500 Cash",
  "Smartphone Cover",
  "Book",
  "Headphones",
  "₹50 Cash",
  "Gift Voucher",
  "Watch",
  "Teddy Bear",
  "Bluetooth Speaker",
  "Movie Ticket",
  "₹200 Cash",
  "Puzzle Game",
  "Perfume",
  "Sunglasses",
  "₹1000 Cash",
  "Board Game",
  "Fitness Band",
  "Digital Clock",
  "Lamp",
  "Shopping Voucher",
  "Laptop Bag",
  "Wireless Mouse",
  "Travel Mug",
  "Notebook Set",
  "Gaming Mousepad",
  "₹250 Cash",
  "Keychain",
  "Water Bottle",
  "Portable Charger",
  "Desk Organizer",
  "Cooking Set",
  "Action Figure",
  "₹300 Cash",
  "Travel Pillow",
  "Mini Backpack",
  "Personalized Mug",
  "Gaming Controller",
  "Camera Strap",
  "Toy Robot",
  "₹750 Cash",
  "Sports Equipment",
  "Pen Set",
  "Bluetooth Earbuds",
  "Digital Photo Frame",
  "Wallet",
  "Backpack",
  "Gift Hamper",
];

pickNumberBtn.addEventListener(`click`, function () {
  for (let i = 1; i < 50; i++) {
    document.getElementById(i).classList.remove("winningBox");
  }
  resultBtn.textContent = `Please wait...⌛⌛`;
  //setTimeout(() => {
  //let randomnumber = Math.random()*50;
  //let withDraw = Math.floor(randomnumber)+1;
  //const gift = gifts[withDraw -1];
  //resultBtn.textContent = `You have got  ${withDraw},and you won ${gift} 🎊`;
  //document.getElementById(withDraw).classList.add("winningBox");
  //},5000);

  let secCount = 0;
  const intervalId = setInterval(function () {
    tickTap.pause();
    tickTap.currentTime =0;
    tickTap.play();
    secCount = secCount + 1;
    const randomBox = Math.floor(Math.random() * 50) + 1;
    console.log(randomBox);
    for (let i = 1; i < 50; i++) {
      if (i === randomBox) {
        document.getElementById(i).classList.add("highlitingBox");
      } else {
        document.getElementById(i).classList.remove("highlitingBox");
      }
    }

    if (secCount === 5) {
      let randomnumber = Math.random() * 50;
      let withDraw = Math.floor(randomnumber) + 1;
      const gift = gifts[withDraw - 1];
      resultBtn.textContent = `You have got  ${withDraw},and you won ${gift} 🎊🎊`;
      document.getElementById(randomBox).classList.remove("highlitingBox");
      document.getElementById(withDraw).classList.add("winningBox");
      tickCompleted.pause();
      tickCompleted.currentTime =0;
      tickCompleted.play();
      clearInterval(intervalId);
    }
  }, 1000);
});

gifts.forEach(function (value, i) {
  const boxElement = `<div class="box" id=${i + 1}>${i + 1}.${value}</div>`;
  console.log(boxElement);
  lotteryContainerSheet.insertAdjacentHTML("beforeend", boxElement);
});
