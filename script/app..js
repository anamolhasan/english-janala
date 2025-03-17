
function removeActiveClass(){
    const activeButtons = document.getElementsByClassName('active')
    for (const btn of activeButtons) {
       btn.classList.remove('active')
    //    console.log(btn)
    }
    // console.log(activeButtons)
 }

// Load category
const loadCategory = async () => {
    try {
        const response = await fetch('https://openapi.programming-hero.com/api/levels/all');
        const data = await response.json();
        displayCategori(data.data);
      
    } catch (error) {
        console.error("Error loading categories:", error);
    }
};

// load words 
const loadCategoryWord = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    show("spiner")  

    fetch(url)
      .then(res => res.json())  // রেসপন্স পার্স করুন
      .then((data) => {
        removeActiveClass();  // আগে থেকে সক্রিয় ক্লাস মুছে ফেলুন
        const clickedButton = document.getElementById(`btn-${id}`);
        clickedButton.classList.add('active');  // ক্লিক করা বাটনে active ক্লাস যোগ করুন
       
   
        displayCategoryWord(data.data);  // ক্যাটাগরি ওয়ার্ড ডিসপ্লে করুন

        makeHide("spiner");  // ডেটা লোড হওয়ার পর স্পিনার লুকান
      })
      .catch((error) => {
        console.error("Error loading categories:", error);
        makeHide("spiner");  // যদি কোনো সমস্যা হয়, স্পিনার লুকান
      });
};


const loadWordDetails = (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    fetch(url)
        .then(res => res.json())
        .then(data => {
            displayWordDetails(data);
        })
        .catch(err => console.error("Error fetching data:", err)); // Error handling
};
// modal data show
const displayWordDetails = (word) => {
    // console.log(word.data.synonyms); // ডাটা চেক করার জন্য

    // Modal ওপেন করো
    document.getElementById('modalWordDetails').showModal();

    // Modal Content আপডেট করো
    const detailsContainer = document.getElementById('details-container');
    
    let synonymsHTML = word.data.synonyms
    .map(i => `<span class="px-3 py-1 bg-blue-200 rounded-md text-[18px] font-[500]">${i}</span>`)
    .join(' ');

    detailsContainer.innerHTML = `
        <div class=" bg-base-100  shadow-sm p-4">
            <h2 class=" text-2xl font-bold">${word.data.word} (<i class="fa-solid fa-microphone-lines"></i>:${word.data.pronunciation == null ?``:`${word.data.pronunciation}`} )</h2>
           
           <div>
                     <h3 class="text-gray-600 py-2 text-xl font-bold">${Object.keys(word.data)[1]} :</h3>
                    <p class="bangla text-sm font-[500]">${word.data.meaning?word.data.meaning:'<span class="text-red-600" >অর্থ পাওয়া যায় নাই</span>' }</p>
                </div>
            <h3 class="text-gray-600 py-2 text-xl font-bold">Example</h3>
             <h3 class="text-gray-600 py-2 text-sm ">${word.data.sentence}</h3>
           
              <div>
                    <h2 class="text-gray-600 py-2 text-xl font-bold">সমার্থক শব্দ গুলো :</h2>
                    <div class="flex gap-4 flex-wrap mt-2 w-[90%]">
                        ${synonymsHTML} 
                    </div>
                </div>

            <div class="mt-4">
                <form method="dialog">
                    <button class="btn">Complete Learning</button>
                </form>
            </div>
        </div>
    `;
};

// Display category function
const displayCategori = (lessons) => {
    // console.log(lessons);

    const categoriContainer = document.getElementById('categori-container');
    categoriContainer.innerHTML = ''; // আগের ডাটা মুছে নতুন যোগ করতে

    lessons.forEach(lesson => {
        // console.log(lesson);

        // সরাসরি বোতাম তৈরি করা হলো
        const button = document.createElement('button');
      
        button.innerHTML = `
       <button id='btn-${lesson.level_no}' onclick='loadCategoryWord(${lesson.level_no})' class="btn btn-outline btn-primary"><i class="fa-solid fa-book-open"></i>Lesson ${lesson.level_no}</button>
        `;

        // বোতামকে কন্টেইনারে অ্যাড করা
        categoriContainer.appendChild(button);
    });
};


const displayCategoryWord = (words)=>{
    // console.log(words)
    const displayCategoryWord = document.getElementById('displayCategoryWord')
    displayCategoryWord.innerHTML=''

    if(words.length ==0){
        displayCategoryWord.innerHTML=`
        <div class="col-span-full text-center flex flex-col justify-center items-center py-20 bg-slate-200 rounded-lg space-y-3">
             <img class="w-[120px]" src="./assets/alert-error.png" alt="">
             <p>এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
              <h2 class="text-2xl font-bold">নেক্সট Lesson এ যান</h2>
          </div>
        `
        return
     }

    for (const word of words) {
        // console.log(word)
        const div = document.createElement('div')
        div.innerHTML=`
        <div class=" border-2  space-y-5 rounded-md shadow-lg shadow-gray-400">
            <div class='hover:bg-slate-200 m-5  p-5  rounded-md'> 
               <div class=" text-center space-y-3  ">
                <h2 class="text-2xl font-bold">${word.word}</h2>
                <p>${Object.keys(word)[3]} / ${Object.keys(word)[4]}</p>
                <p class='text-sm font-semibold text-gray-500'>${word.meaning == null ?`অর্থ পাওয়া যায় নাই`:`${word.meaning}`} / ${word.pronunciation}</p>
             </div>
            <div class="flex  justify-between px-8">
                <i class="fa-solid fa-circle-info hover:bg-gray-400 p-2 rounded-md hover:text-white" onclick='loadWordDetails(${word.id})'></i>
                <i onclick="pronounceWord('${word.word}')" class="fa-solid fa-volume-high hover:bg-gray-400 p-2 rounded-md hover:text-white"></i>
            </div>
            </div>
        </?div>
        `
       displayCategoryWord.appendChild(div)
    }
}

function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-EN'; 
    window.speechSynthesis.speak(utterance);
}


const makeHide = (id) => {
    document.getElementById(id).style.display='none';
}

const show = (id) => {
    document.getElementById(id).style.display = "block";
}
// Call the function
loadCategory();
// loadWord()