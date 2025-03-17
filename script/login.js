document.getElementById('login-control').addEventListener('click', (event) => {
    event.preventDefault();

    const accountName = document.getElementById('account-name').value.trim();  // ট্রিম করে বাড়তি স্পেস সরানো হলো
    const digite = document.getElementById('digite').value.trim();
    const digiteNumber = Number(digite);

    if (!accountName) {
        Swal.fire('❌ ভুল অ্যাকাউন্ট: অ্যাকাউন্ট নেম দিতে হবে!');
        return;
    }

    if (isNaN(digiteNumber)) {
        Swal.fire('❌ ভুল পিন: শুধুমাত্র সংখ্যা দিন!');
        return;
    }

    if (digiteNumber === 123456) {
        Swal.fire('✅ লগইন সফল: Welcome, ' + accountName + '!');

        // মেনু আইটেম দেখানো
        makeShow("navbar");
        makeShow("Learn");
        makeShow("FAQ");
        makeHidebanner("banner")

    } else {
        Swal.fire('❌ ভুল পিন: Pin ঠিক নেই');
    }
});

document.getElementById("logout").addEventListener('click', (event)=>{
    event.preventDefault()
    const accountName = document.getElementById('account-name').value.trim();
    Swal.fire('✅ লগ আউট সফল: Welcome, ' + accountName + '!');
    makeHidebanner("navbar")
    makeHidebanner("Learn")
    makeHidebanner("FAQ")
    makeShow("banner");

})
// Elements Show & Hide Functions
const makeHidebanner = (id) => {
    const element = document.getElementById(id);
    if (element) element.style.display = 'none';
}

const makeShow = (id) => {
    const element = document.getElementById(id);
    if (element) element.style.display = 'block';
}
