const MAX_LIVES = 3;
const LIFE_PENALTY = 20;
const LEVEL_BONUS = 50;

function getLevelPoints(levels) {
    // points მხოლოდ ციკლში ჩანდა
    let points = 0;

    for (let level = 1; level <= levels; level++) {
        points += level * 10;
    }

    return points;
}

function getBonus(levels) {
    // >=-იას გარეშე 5ივე დონეზე არ მუშაობდა
    if (levels >= 5) {
        return LEVEL_BONUS;
    }

    return 0;
}

function getPenalty(lives) {
    //  const-ით არის შექმნილი და არ იცვლება
    let penalty = 0;

    if (lives < MAX_LIVES) {
        penalty = (MAX_LIVES - lives) * LIFE_PENALTY;
    }

    return penalty;
}

function getScore(levels, lives, coins) {
    const points = getLevelPoints(levels) + getBonus(levels) - getPenalty(lives);

    // coins ტექსტი იყო
    return points + Number(coins);
}

function getRank(score) {
    let rank = 'ბრინჯაო';

    if (score >= 150) {
        rank = 'ოქრო';
    }

    //  if-ის ნაცვლად else if
    else if (score >= 50) {
        rank = 'ვერცხლი';
    }

    return rank;
}

function printResult(player, levels, lives, coins) {
    const score = getScore(levels, lives, coins);
    console.log(`${player}: ${score} ქულა — ${getRank(score)}`);
}

printResult('ლუკა', 5, 2, '10');
printResult('ანა', 3, 3, '0');
printResult('დათო', 2, 2, '4');