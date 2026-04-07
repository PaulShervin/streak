import jsonfile from 'jsonfile';
import moment from 'moment';
import simpleGit from 'simple-git';
import random from 'random';

const path = './data.json';

const markCommit = async (x, y) => {
    // Calculates the date based on X (weeks ago) and Y (days of the week)
    const date = moment().subtract(1, 'y').add(1, 'd')
                  .add(x, 'w').add(y, 'd').format();

    const data = { date: date };

    await jsonfile.writeFile(path, data);

    const git = simpleGit();
    await git.add([path]);
    // Uses the date as the commit message and the actual commit timestamp
    await git.commit(date, {'--date': date});
};

const makeCommits = async (n) => {
    if (n === 0) {
        return await simpleGit().push(['-u', 'origin', 'main']);
    }

    // Randomly picks a week (0-54) and a day (0-6)
    const x = random.int(0, 54);
    const y = random.int(0, 6);
    
    console.log(`Committing for week ${x}, day ${y}...`);
    await markCommit(x, y);
    
    await makeCommits(n - 1);
};

// Change this number to control how many "activity dots" you want to generate
makeCommits(500);