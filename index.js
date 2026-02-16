function task1() {
    let now = new Date();

    let months = [
        "январь", "февраль", "март", "апрель", "май", "июнь",
        "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"
    ];

    let weekDays = [
        "воскресенье", "понедельник", "вторник", "среда",
        "четверг", "пятница", "суббота"
    ];

    let year = now.getFullYear();
    let month = months[now.getMonth()];
    let weekDay = weekDays[now.getDay()];

    console.log(`Сегодня: ${year} год, ${month}, ${weekDay}`);
}
function task2() {
    function getTimeOfDay() {
        let now = new Date();
        let hour = now.getHours();
        console.log(`Текущее время: ${hour}:${now.getMinutes()}`);
        if (hour >= 0 && hour < 6) {
            return "ночь (0-6)";
        } else if (hour >= 6 && hour < 12) {
            return "утро (6-12)";
        } else if (hour >= 12 && hour < 18) {
            return "день (12-18)";
        } else if (hour >= 18 && hour < 24) {
            return "вечер (18-24)";
        }
    }
    console.log("Сейчас:", getTimeOfDay());
}
function task3() {
    let text = "   JavaScript — это круто!   ";
    let result = text.trim().toUpperCase();
    console.log(result);
}
function task4() {
    let birthDate = prompt("Введите дату рождения (ГГГГ-ММ-ДД):");
    let today = new Date();
    let birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    if (today.getMonth() < birth.getMonth() ||
        (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) {
        age--;
    }
    console.log(`Вам ${age} лет`);
}
function task5() {
    let fullName = prompt("Введите ваше ФИО");
    function shortName(fullName) {
        let parts = fullName.split(' ');
        let lastName = parts[0];
        let firstName = parts[1][0] + '.';
        let middleName = parts[2][0] + '.';
        return lastName + ' ' + firstName + middleName;
    }
    console.log(shortName(fullName));
}
function task6() {
    let str = prompt("Введите ваше ФИО");
    
    function countWords(str) {
        let parts = str.split(' ');
        let result = parts.length;
        return result;
    }
    
    // let wordCount = countWords(str);
    console.log("Количество слов:", countWords(str));

}

