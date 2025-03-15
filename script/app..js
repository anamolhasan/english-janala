function removeActiveClass(){
    const activeButtons = document.getElementsByClassName('active')
    for (const btn of activeButtons) {
       btn.classList.remove('active')
       console.log(btn)
    }
    console.log(activeButtons)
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
const loadCategoryWord =  (id) => {
    // try {
    //     const response = await fetch(`https://openapi.programming-hero.com/api/level/${id}`);
    //     const data = await response.json();
    //     displayCategoryWord(data.data);

    // } catch (error) {
    //     console.error("Error loading categories:", error);
    // }
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
      .then(res => res.json())
      .then((data)=>{
        removeActiveClass()
         const clickedButton = document.getElementById(`btn-${id}`)
         clickedButton.classList.add('active')
        displayCategoryWord(data.data);
      })
};

const displayCategoryWord = (words)=>{
    // console.log(words)
    const displayCategoryWord = document.getElementById('displayCategoryWord')
    displayCategoryWord.innerHTML=''

    if(words.length ==0){
        displayCategoryWord.innerHTML=`
        <div class="col-span-full text-center flex flex-col justify-center items-center py-20">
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
        <div class="bg-white w-96  border-2 py-8 space-y-5">
            <div class=" text-center space-y-3">
                <h2 class="text-2xl font-bold">${word.word}</h2>
                <p>${Object.keys(word)[3]} / ${Object.keys(word)[4]}</p>
                <p class='text-sm font-semibold text-gray-500'>${word.meaning == null ?``:`${word.meaning}`} , ${word.pronunciation}</p>
             </div>
            <div class="flex  justify-between px-8">
                <i class="fa-solid fa-circle-info"></i>
                <i class="fa-solid fa-volume-high"></i>
            </div>
        </div>
        `
       displayCategoryWord.appendChild(div)
    }
}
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


// Call the function
loadCategory();
// loadWord()