

const loadLesson = ()=>{
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then((res) => res.json())
    .then((json) => displayLesson(json.data));
}

const loadLevelWords = (id)=>{
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
    .then((res) => res.json())
    .then((json) => displayWord(json.data))
}

const displayWord =(words) => {
   const wordContainer = document.getElementById('word-container')
   wordContainer.innerHTML = "";

   if(words.length === 0){
     wordContainer.innerHTML = `
     
     <div class="text-container bg-sky-100 col-span-full text-center py-8 font-bangla rounded-lg">
         <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <p class="text-sm text-[#79716b] pb-5">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h2 class="text-3xl font-semibold">পূর্ববর্তী অথবা পরবর্তী Lesson এ যান</h2>
    </div>

     `;
   }

   for(const word of words){
    const card = document.createElement('div')
    card.innerHTML = `

            <div class="bg-white p-6 text-center rounded-lg h-[100%]">
                <h2 class="text-3xl font-bold mb-5">${word.word? word.word : "শব্দ পাওয়া যায়নি 😭"}</h2>
                <p>Meaning/Pronounciation</p>
                <div class="text-2xl font-bold text-gray-700 mt-3">"${word.meaning ?  word.meaning : "অর্থ পাওয়া যায়নি 😭" }/ ${word.pronunciation? word.pronunciation :"pronounciation পাওয়া যায়নি 😭"}"</div>
                <div class="buttons flex items-end  justify-between  mt-20 ">
                    <button class="bg-[#e8f4ff] p-3 rounded-lg cursor-pointer"><i class="fa-solid fa-circle-info text-lg"></i></button>
                    <button class="bg-[#e8f4ff] p-3 rounded-lg cursor-pointer"><i class="fa-solid fa-volume-high text-lg"></i></button>
                </div>
           </div>
    
    `;

    wordContainer.append(card);
    
   }
}


const displayLesson =(lessons) => {

    const lessonContainer = document.getElementById('lesson-container')
    lessonContainer.innerHTML = "";
   for(const lesson of lessons){

    const btnDiv = document.createElement('div')
    btnDiv.innerHTML = `
          <button onClick = "loadLevelWords(${lesson.level_no})" class="btn btn-outline btn-primary py-8"><span><i class="fa-solid fa-book-open"></i>  Lesson - ${lesson.level_no} <br>   <span class="text-[10px]">${lesson.lessonName}</span></span></button>
           
    
    `;

    lessonContainer.append(btnDiv);
    
   }
}
loadLesson();