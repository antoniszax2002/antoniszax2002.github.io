const grades = document.querySelectorAll('.grade');

grades.forEach((grade) => {
    grade.addEventListener('toggle', () => {

        if (grade.open) {
            grades.forEach((otherGrade) => {

                if (otherGrade !== grade) {
                    otherGrade.open = false;
                }

            });
        }

    });
});