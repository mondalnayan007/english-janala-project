
// lessos gulo load korar jonno

const loadLesson = ()=>{
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then((res) => res.json())
    .then((json) => {
          
        displayLesson(json.data)
    });
}

// modal er details load korar jonno

const loadWordDetails = (id) =>{
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    fetch(url)
    .then((res) => res.json())
    .then((json)=> displayWordDetails(json.data))
}


// "word": "Eager",
// "meaning": "আগ্রহী",
// "pronunciation": "ইগার",
// "level": 1,
// "sentence": "The kids were eager to open their gifts.",
// "points": 1,
// "partsOfSpeech": "adjective",
// "synonyms": [
// "enthusiastic",
// "excited",
// "keen"
// ],
// "id": 5

// modal e details dekhanor jonno

const displayWordDetails = (details)=>{
     console.log(details);

     const modalContainer = document.getElementById('my_modal_5')
     const detailsContainer = document.getElementById('details-container')
     
    
    
      detailsContainer.innerHTML= `
                <h2 class="text-3xl font-bold mb-3">${details.word}(<i class="fa-solid fa-microphone"></i> :${details.meaning})</h2>
            <div class="py-3">
                    <h3 class="text-lg font-bold">Meaning</h3>
                    <p class="">${details.meaning}</p>
            </div>
            <div >
                    <h3 class="text-lg font-bold ">Example</h3>
                    <p class="mb-4">${details.sentence} </p>
            </div>

            <div >

                 <p class="mb-2 font-bold" >সমার্থক শব্দ গুলো</p>
                 
                 <div>${createElement(details.synonyms)}</div>
            </div>
               
                    <form  method="dialog">
                        <!-- if there is a button in form, it will close the modal -->
                        <button class="btn btn-primary  mt-5 w-[50%] ">Learning Completed</button>
                    </form>
               
      
      `;
      modalContainer.showModal();
   

}

//  modals synonyms

const createElement =(arr) =>{
    const htmlElements = arr.map(el => `<span class="btn">${el}</span>`);
    return(htmlElements.join(" "));
}


// level er data load er jonno

const loadLevelWords = (id)=>{
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
    .then((res) => res.json())
    .then((json) => {
        const allBtns = document.querySelectorAll('.btns')
          allBtns.forEach(btn => {
            btn.classList.remove('active')
          })
        const clickBtn = document.getElementById(`lesson-btn-${id}`);
        clickBtn.classList.add('active');
        displayWord(json.data)
    })

}

function pronounceWord(wordEn, wordBn) {
  const voices = window.speechSynthesis.getVoices();

  // English
  const utteranceEn = new SpeechSynthesisUtterance(wordEn);
  utteranceEn.lang = "en-US";

  // Bangla fallback (English voice)
  const utteranceBn = new SpeechSynthesisUtterance(wordBn);
  utteranceBn.lang = "en-US"; // Windows 10 এ কোনো bn voice না থাকলে fallback

  utteranceEn.onend = () => {
    window.speechSynthesis.speak(utteranceBn);
  };

  window.speechSynthesis.speak(utteranceEn);
}


// word gulo card akare display korar jonno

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
                    <button onclick="loadWordDetails(${word.id})" class="bg-[#e8f4ff] p-3 rounded-lg cursor-pointer"><i class="fa-solid fa-circle-info text-lg"></i></button>
                    <button onClick=" pronounceWord('${word.word}' , '${word.meaning}')" class="bg-[#e8f4ff] p-3 rounded-lg cursor-pointer"><i class="fa-solid fa-volume-high text-lg"></i></button>
                </div>
           </div>
    
    `;

    wordContainer.append(card);
    
   }
}


// lesson gulo display korar jonno

const displayLesson =(lessons) => {

    const lessonContainer = document.getElementById('lesson-container')
    lessonContainer.innerHTML = "";
   for(const lesson of lessons){

    const btnDiv = document.createElement('div')
    btnDiv.innerHTML = `
          <button id="lesson-btn-${lesson.level_no}" onClick = "loadLevelWords(${lesson.level_no})" class=" btns btn btn-outline btn-primary py-8"><span><i class="fa-solid fa-book-open"></i>  Lesson - ${lesson.level_no} <br>   <span class="text-[10px]">${lesson.lessonName}</span></span></button>
           
    
    `;

    lessonContainer.append(btnDiv);
    
   }
}
loadLesson();