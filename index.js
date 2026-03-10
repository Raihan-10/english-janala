const createElements = (arr) => {
    const htmlElement = arr.map(el => `<span class = "btn">${el}</span>`);
    return htmlElement.join(" ");
}

// spinner
const manageSpinner = (status) => {
    if (status == true) {
        document.getElementById('spinner').classList.remove('hidden')
        document.getElementById('word-container').classList.add('hidden')
    }
    else {
        document.getElementById('spinner').classList.add('hidden')
        document.getElementById('word-container').classList.remove('hidden')
    }
}

const loadLessons = () => {
    const url = 'https://openapi.programming-hero.com/api/levels/all'
    fetch(url)
        .then(res => res.json())
        .then(data => displayLessons(data.data))
};

const removeActive = () => {
    const lessonButton = document.querySelectorAll('.lesson-btn');
    lessonButton.forEach((btn) => {
        btn.classList.remove('active');
    })

    // console.log(lessonActive);

}

// loadLevelWord()
const loadLevelWord = (id) => {
    // console.log(id);
    manageSpinner(true)
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    // fetch(url)
    // console.log(url);
    fetch(url)
        .then(res => res.json())
        .then(data => {
            removeActive();
            const clickBtn = document.getElementById(`lesson-btn-${id}`);
            clickBtn.classList.add('active');
            displayLevelWord(data.data)
        }
        )
}

const loadWordDetail = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    const details = await res.json();
    displayWordDetails(details.data);

}

// {
//     "word": "Eager",
//     "meaning": "আগ্রহী",
//     "pronunciation": "ইগার",
//     "level": 1,
//     "sentence": "The kids were eager to open their gifts.",
//     "points": 1,
//     "partsOfSpeech": "adjective",
//     "synonyms": [
//         "enthusiastic",
//         "excited",
//         "keen"
//     ],
//     "id": 5
// }

const displayWordDetails = (word) => {
    // console.log(word);
    const detailsBox = document.getElementById('details-container');
    detailsBox.innerHTML = `
    <div class="">
                    <h2 class="font-bold">${word.word}(<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</h2>
                </div>
            
            <div class="">
                <h2 class="font-bold">Meaning</h2>
                <p>${word.meaning}</p>
            </div>
            <div class="">
                <h2 class="font-bold">Example</h2>
                <p>${word.sentence}</p>
            </div>
            <div class="space-y-3">
                <h2 class="font-bold">Synonym</h2>
                <div class ="space-x-3">${createElements(word.synonyms)}
                </div>
            </div>
            `;

    document.getElementById('my_modal_5').showModal()
}

const displayLevelWord = (words) => {
    // console.log(words);
    // get the container
    const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML = '';

    // {
    //     "id": 80,
    //     "level": 1,
    //     "word": "Run",
    //     "meaning": "দৌড়ানো",
    //     "pronunciation": "রান"
    // }

    if (words.length == 0) {
        wordContainer.innerHTML = `
<div class="text-center col-span-full rounded-xl space-y-6 font-bangla">
        <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <p class=" text-xl text-gray-500">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h2 class="font-bold text-4xl">নেক্সট Lesson এ যান</h2>
       </div>`;
        manageSpinner(false)
        return;
    }


    // get into every words
    words.forEach((word) => {
        // console.log(word);

        // create element
        const card = document.createElement('div');
        card.innerHTML = `
     <div class="card bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
            <h2 class="font-bold text-2xl">${word.word ? word.word : 'শব্দ পাওয়া যায় নি'}</h2>
            <p class = "font-semibold">Meaning/Pronunciation</p>
            <div class = "text-2xl font-medium font-bangla">
            <p class="font-semibold">${word.meaning ? word.meaning : 'অর্থ পাওয়া যায় নি'}/${word.pronunciation ? word.pronunciation : ' Pronunciation পাওয়া যায় নি'}</p>
            </div>
            <div class="flex justify-between items-center">
                <button onclick="loadWordDetail(${word.id})" class="btn  bg-[#1a91ff10] hover:bg-[#1a91ff50]"><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn bg-[#1a91ff10] hover:bg-[#1a91ff50]"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
    `;
        // append
        wordContainer.appendChild(card)
    })
    manageSpinner(false);
}

const displayLessons = (lessons) => {
    console.log(lessons);
    // get the container
    const levelContainer = document.getElementById('level-container');
    levelContainer.innerHTML = '';
    // get into every lessons
    for (let lesson of lessons) {
        // create element

        const btnDiv = document.createElement('div');
        btnDiv.innerHTML = `
        <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn">
        <i class="fa-solid fa-book"></i>Lesson - ${lesson.level_no}</button>
                   
        `;
        // append into container

        levelContainer.appendChild(btnDiv)

    }

}
loadLessons();

// search
document.getElementById('btn-search').addEventListener('click', () => {
    const input = document.getElementById('input-search');
    const serachValue = input.value.trim().toLowerCase();
    // console.log(serachValue);
    fetch('https://openapi.programming-hero.com/api/words/all')
        .then(res => res.json())
        .then((data) => {
            const allWords = data.data;
            const filter = allWords.filter((words) =>
                words.word.toLowerCase().includes(serachValue)
            );

displayLevelWord(filter)

        });

})

