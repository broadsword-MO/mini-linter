const story =
    'Last weekend, I took literally the most beautiful bike ride of my life. The route is called "The 9W to Nyack" and it actually stretches all the way from Riverside Park in Manhattan to South Nyack, New Jersey. It\'s really an adventure from beginning to end! It is a 48 mile loop and it basically took me an entire day. I stopped at Riverbank State Park to take some extremely artsy photos. It was a short stop, though, because I had a really long way left to go. After a quick photo op at the very popular Little Red Lighthouse, I began my trek across the George Washington Bridge into New Jersey.  The GW is actually very long - 4,760 feet! I was already very tired by the time I got to the other side.  An hour later, I reached Greenbrook Nature Sanctuary, an extremely beautiful park along the coast of the Hudson.  Something that was very surprising to me was that near the end of the route you actually cross back into New York! At this point, you are very close to the end.';

const overusedWords = ['really', 'very', 'basically'];

const unnecessaryWords = ['extremely', 'literally', 'actually'];

// Split the string into individual words and save them in a new array called storyWords
const storyWords = story.split(' ').filter((word) => word !== '');
console.log('storyWords', storyWords);

// Log how many words there are in this story to the console.
console.log('How many words in the story', storyWords.length);

// Filter out unnecessaryWords. Save the remaining words in an array called betterWords.
const betterWords = storyWords.filter(
    (word) => !unnecessaryWords.includes(word),
);

// There is an array of words called overusedWords. These are words overused in this story. You want to let the user of your program know how many times they have used these overused words.
// make an array of every used overused word
const overusedWordOccurrences = storyWords.filter((word) =>
    overusedWords.includes(word),
);
// count how many overused words
const overusedWordCount = overusedWordOccurrences.length;
console.log('overusedWordCount', overusedWordCount);

// Count how many sentences are in the paragraph. Remember that all of the sentences in this paragraph end with a period (.) or an exclamation mark (!).
const sentenceCount = storyWords.filter(
    // (word) => word.includes('.') || word.includes('!'),
    (word) => ['.', '!'].includes(word.at(-1)),
).length;

// Log these items to the console:
//  word count
console.log('betterWords', betterWords.length);
// The sentence count
console.log('sentenceCount', sentenceCount);
// The number of times each overused word appears
function logOverusedWordCounts(wordsArr, overusedWordsArr) {
    console.log('Overused words -');

    for (const overusedWord of overusedWordsArr) {
        const count = wordsArr.filter((word) => word === overusedWord).length;
        console.log(`${overusedWord}: ${count}`);
    }
}

logOverusedWordCounts(storyWords, overusedWords);

// You could choose to simply log them one by one or, for a challenge, create a function that logs all of them with some formatting.
function logStoryStats(
    wordCount,
    sentenceCount,
    removedWordCount,
    improvedWordCount,
    overusedWordCount,
    overusedWordsArr,
) {
    console.log(
        `Your story has ${sentenceCount} sentences and ${wordCount} words.
We removed ${removedWordCount} unnecessary words, leaving ${improvedWordCount}.
You did use ${overusedWordCount} words that often get over represented, such as: ${[...new Set(overusedWordsArr)].join(', ')}... but we left these in.
Below you will find your text with some modest improvements.`,
    );
}

logStoryStats(
    storyWords.length,
    sentenceCount,
    storyWords.length - betterWords.length,
    betterWords.length,
    overusedWordCount,
    overusedWordOccurrences,
);
// Log the betterWords array to the console as a single string.
console.log(betterWords.join(' '));

// alert the user how many overused words
window.alert(
    `You have used ${overusedWordCount} words that are often overused!`,
);
