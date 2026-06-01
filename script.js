var soundMap = {
    'أ': 'alif',
    'ب': 'baa',
    'ت': 'ta',
    'ث': 'thaa',
    'ج': 'jiim',
    'ح': 'haa',
    'خ': 'khaa',
    'د': 'daal',
    'ذ': 'dhaal',
    'ر': 'raa',
    'ز': 'zaay',
    'س': 'siin',
    'ش': 'shiin',
    'ص': 'saad',
    'ض': 'daad',
    'ط': 'taa',
    'ظ': 'dhaa',
    'ع': 'ain',
    'غ': 'ghain',
    'ف': 'faa',
    'ق': 'qaaf',
    'ك': 'kaaf',
    'ل': 'laam',
    'م': 'miim',
    'ن': 'nuun',
    'ه': 'ha',
    'و': 'waaw',
    'ي': 'yaa'
};

function showArabicPopup(letter, diacritic) {
    var popup = document.getElementById("arabic-popup");
    var letterWithoutDiacritics = document.getElementById("letter-without-diacritics");
    var letterWithFatha = document.getElementById("letter-with-fatha");
    var letterWithKasrah = document.getElementById("letter-with-kasrah");
    var letterWithDamma = document.getElementById("letter-with-damma");

    letterWithoutDiacritics.innerHTML = localStorage.getItem('englishLetter');
    var letterWithFathaText = localStorage.getItem('englishLetter') + "َ";
    letterWithFatha.innerHTML = letterWithFathaText;
    var letterWithKasrahText = localStorage.getItem('englishLetter') + "ِ";
    letterWithKasrah.innerHTML = letterWithKasrahText;
    var letterWithDammaText = localStorage.getItem('englishLetter') + "ُ";
    letterWithDamma.innerHTML = letterWithDammaText;

    popup.style.display = "flex";
}

function closeArabicPopup() {
    var popup = document.getElementById("arabic-popup");
    popup.style.display = "none";
}

function closeInfoPopup() {
    var popup = document.getElementById("info-popup");
    popup.style.display = "none";
}

window.onclick = function (event) {
    if (event.target == document.getElementById("arabic-popup")) {
        closeArabicPopup();
    }
        if (event.target == document.getElementById("info-popup")) {
            closeInfoPopup();
        }
};

function playSound(letter, diacritic) {
    var filename;
    if (diacritic === "without") {
        filename = 'sounds/' + soundMap[letter] + '_without_diacritics.mp3';
    } else {
        filename = 'sounds/' + soundMap[letter] + '_with_' + diacritic + '.mp3';
    }

    var audio = new Audio(filename);
    audio.onerror = function() {
        console.warn("Audio file not found:", filename);
    };
    audio.play();
}

document.addEventListener("DOMContentLoaded", function () {
    var gridItems = document.querySelectorAll('.grid-container > .grid-item[data-letter]');
    gridItems.forEach(function (item) {
        item.addEventListener('click', function () {
            var letter = this.dataset.letter;
            localStorage.setItem('englishLetter', letter);
            showArabicPopup();
        });
    });

    var popupItems = document.querySelectorAll('.popup-grid-item');
    popupItems.forEach(function (item) {
        item.addEventListener('click', function () {
            var letter = localStorage.getItem('englishLetter');
            var diacritic = this.getAttribute('data-diacritic');
            playSound(letter, diacritic);
        });
    });
});

//check for missing audio files
/*
function checkAudioFiles() {
    var missingFiles = [];

    for (var letter in soundMap) {
        var filenameWithoutDiacritics = 'sounds/' + soundMap[letter] + '_without_diacritics.mp3';
        var filenameWithFatha = 'sounds/' + soundMap[letter] + '_with_fatha.mp3';
        var filenameWithKasrah = 'sounds/' + soundMap[letter] + '_with_kasra.mp3';
        var filenameWithDamma = 'sounds/' + soundMap[letter] + '_with_dhumma.mp3';

        var audioWithoutDiacritics = new Audio(filenameWithoutDiacritics);
        var audioWithFatha = new Audio(filenameWithFatha);
        var audioWithKasrah = new Audio(filenameWithKasrah);
        var audioWithDamma = new Audio(filenameWithDamma);

        if (!audioWithoutDiacritics.canPlayType('audio/mpeg') || !audioWithFatha.canPlayType('audio/mpeg') ||
            !audioWithKasrah.canPlayType('audio/mpeg') || !audioWithDamma.canPlayType('audio/mpeg')) {
            missingFiles.push(letter);
        }
    }

    if (missingFiles.length > 0) {
        console.log("Missing audio files:");
        console.log(missingFiles);
    } else {
        console.log("All audio files found.");
    }
}

*/

function showInfoPopup () {
    var popup = document.getElementById("info-popup");
    popup.style.display = "flex";
}

//mobile menu
function toggleMobileMenu() {
    var mobileMenu = document.getElementById("mobileMenu");
    mobileMenu.classList.toggle("active");
}

// Function to generate Arabic letters for beginning, middle, and end positions
function generateArabicLetters(position) {
    var gridItems = document.querySelectorAll('.grid-item');



    // Example words for beginning, middle, and end positions
    var exampleWords = {
     'beginning': ['أ', 'بـ', 'تـ', 'ثـ', 'جـ', 'حـ', 'خـ', 'د', 'ذ', 'ر', 'ز', 'سـ', 'ش', 'صـ', 'ضـ', 'ط', 'ظ', 'عـ', 'غـ', 'فـ', 'قـ', 'كـ', 'لـ', 'مـ', 'نـ', 'هه', 'و', 'يـ'],
                'middle': ['ـا', 'ـبـ', 'ـتـ', 'ـثـ', 'ـجـ', 'ـحـ', 'ـخـ', 'د', 'ذ', 'ر', 'ز', 'ـسـ', 'ـشـ', 'ـصـ', 'ـضـ', 'ـطـ', 'ـظـ', 'ـعـ', 'ـغـ', 'ـفـ', 'ـقـ', 'ـكـ', 'ـلـ', 'ـمـ', 'ـنـ', 'ـه', 'ـو', 'ـيـ'],
           'end': ['ـا', 'ـب', 'ـت', 'ـث', 'ـج', 'ـح', 'ـخ', 'ـد', 'ـذ', 'ـر', 'ـز', 'ـس', 'ـش', 'ـص', 'ـض', 'ـط', 'ـظ', 'ـع', 'ـغ', 'ـف', 'ـق', 'ـك', 'ـل', 'ـم', 'ـن', 'ـه', 'ـو', 'ـي']
    };

    // Iterate over grid items and set Arabic letters and example words based on position
    gridItems.forEach(function(item, index) {
        item.innerHTML = '<span class="example-word">' + exampleWords[position][index] + '</span>';
    });

    document.getElementById("mobileMenu").classList.remove("active");
}

