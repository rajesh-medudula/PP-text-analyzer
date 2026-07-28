const userInput = document.getElementById("user-input");
const statList = document.querySelector(".stats-list");

const charCountEle  = document.getElementById("charcount");
const wordCountEle = document.getElementById("wordcount");
const charNoSpaceEle = document.getElementById("charnospacecount");
const sentCountEle = document.getElementById("sentcount");
const paraCountEle = document.getElementById("paracount");
const vowelCountEle = document.getElementById("vowelcount");
const consCountEle = document.getElementById("conscount");
const numCountEle = document.getElementById("numcount");
const specialCountEle = document.getElementById("specialcount");
const estTimeEle = document.getElementById("esttime");

// noification
const notifCopy = document.getElementById("notifCopy");
const notifClear = document.getElementById("notifClear");

// btns
const btnClear = document.getElementById("btn-clear");
const btnCopy = document.getElementById("btn-cpy");

const wordCountRegex = /(?!\d+$)(?!\p{RGI_Emoji}+$)(?:[\p{L}\p{N}\p{RGI_Emoji}]+)/ivgm;
const spaceExludeWordRegex = /[^\s]/igm;
const sentenceCountRegex = /[^\.!?]+./igm;
const paragraphCountRegex = /\n\s*\n/gm;
const vowelCountRegex = /[aeiou]/igm;
const consonantCountRegex = /[^aeiou\W\d_]/igm;
const numberCountRegex = /\d/igm;
const specialCharCountRegex = /[^a-z\d\s]/igm;

const getStats = (userInput) => {
  const userText = userInput;
  const statsObj = {};

  let charCount = userText;
  let wordsCount = userText.match(wordCountRegex);
  let wordsCountSpaceExclude = userText.match(spaceExludeWordRegex) != null? userText.match(spaceExludeWordRegex).join("") : 0;
  let sentenceCount = userText.match(sentenceCountRegex);
  let paragraphCount = userText.trim().split(paragraphCountRegex).filter(para => para.length > 0);
  let vowelCount = userText.match(vowelCountRegex);
  let consonantCount = userText.match(consonantCountRegex) != null? userText.match(consonantCountRegex).join("") : 0;
  let numberCount = userText.match(numberCountRegex);
  let specialCharCount = userText.match(specialCharCountRegex);

  const statsList = [charCount, wordsCount, wordsCountSpaceExclude, sentenceCount, paragraphCount, vowelCount, consonantCount, numberCount, specialCharCount];

  statsList.forEach((stat, index) => {
    if (stat) {
      statsList[index] = stat.length;
    } else {
      statsList[index] = 0;
    }
  });

  const totalMins = statsList[1] / 200;
  const mins = Math.floor(totalMins);
  const secs = Math.floor((totalMins % 1) * 60);

  statsObj["character_count"] = statsList[0];
  statsObj["word_count"] = statsList[1];
  statsObj["char_count_no_space"] = statsList[2];
  statsObj["sentence_count"] = statsList[3];
  statsObj["paragraph_count"] = statsList[4];
  statsObj["vowel_count"] = statsList[5];
  statsObj["consonant_count"] = statsList[6];
  statsObj["number_count"] = statsList[7];
  statsObj["special_char_count"] = statsList[8];
  statsObj["estimated_read_time"] = `${mins}m ${secs}s`;



  return statsObj;
}

const assignValues = (userWords) => {
  const stats = getStats(userWords);

  charCountEle.textContent = stats.character_count;
  wordCountEle.textContent = stats.word_count;
  charNoSpaceEle.textContent = stats.char_count_no_space;
  sentCountEle.textContent = stats.sentence_count;
  paraCountEle.textContent = stats.paragraph_count;
  vowelCountEle.textContent = stats.vowel_count;
  consCountEle.textContent = stats.consonant_count;
  numCountEle.textContent = stats.number_count;
  specialCountEle.textContent = stats.special_char_count;
  estTimeEle.textContent = stats.estimated_read_time;
}

let userWords = "";

userInput.addEventListener("input", (e) => {
  userWords = e.target.textContent;
  assignValues(userWords);
})

// notif
const showNotice = (action) => {
  if (action === "clear") {
    notifClear.style.display = "block";
    setTimeout(() => {
      notifClear.style.display = "none";
    }, 5000);
  } else if (action === "copy") {
    notifCopy.style.display = "block";
    setTimeout(() => {
      notifCopy.style.display = "none";
    }, 5000);
  }
}

// clr text

const clearText = () => {
  if (userWords !== "") {
    userWords = "";
    userInput.innerText = "";
    assignValues(userWords);
    showNotice("clear");
  }
}

btnClear.addEventListener("click", () => {
  clearText();
});

// cpy text

const copyText = async () => {
  const textToCopy = userWords;

  if (textToCopy !== "") {
    try {
      await navigator.clipboard.writeText(textToCopy);
      showNotice("copy");
    }
    catch (err) {
      console.log("cpy failed");
    }
  }
}

btnCopy.addEventListener("click", () => {
  copyText();
})