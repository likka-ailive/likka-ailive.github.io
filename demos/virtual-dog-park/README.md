# Virtual Dog Park

A small website for a first-year programming lab. It has a dog encyclopedia and one virtual dog that a visitor can adopt, feed, play with, and grow.

The SVG illustrations in `assets` were drawn for this project. They are not photographs of real dogs.

## Features

- Encyclopedia entries for Beagle, Golden Retriever, and Poodle, each with a local illustration and short care notes.
- Adopt one dog by choosing a breed and entering a name.
- Feed and Play raise happiness. Next Day advances the day and lowers happiness.
- A growth label, a growth bar, and the dog illustration all change with the stage.
- The dog is saved in the browser and restored after a refresh.
- Start Over asks for confirmation before deleting that saved dog.

## Preview

Open the project folder in VS Code or Cursor. Right-click `index.html` and choose **Open with Live Server**. The browser should show an address such as `http://127.0.0.1:5500`. Use that same address when checking saved progress. Do not open the file with a `file://` address.

## Growth and happiness

A new dog starts on Day 1, at the Puppy stage, with happiness 50.

- Feed and Play each add 10 happiness. Happiness never goes above 100.
- Next Day adds 1 day and subtracts 5 happiness. Happiness never goes below 0.
- Day 1 is Puppy. Days 2 and 3 are Young Dog. Day 4 onward is Adult Dog.

## Saved progress

Pet progress is stored in this browser with `localStorage`, under the key `virtualDogParkPetV1`. It stays on the same browser and device. It is not stored in a GitHub account, and it is not uploaded with the Git repository.

## Manual testing checklist

- Three breed entries and three illustrations appear.
- A name can be adopted. An empty name is rejected. A name stops at 20 characters.
- Feed and Play change happiness, and the value stays between 0 and 100.
- Day 2 shows Young Dog. Day 4 shows Adult Dog. The growth bar and illustration have three different sizes.
- Refreshing the page restores the same dog.
- Start Over asks before deleting. Cancel keeps the dog. Confirm clears the saved dog.
- The page can be read in a narrow window.
