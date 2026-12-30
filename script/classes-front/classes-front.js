import { chapters } from "./chapters.js";

const chaptersDiv = document.querySelector('.chapters');

let currentClass = '';
let chaptersHTML = '';

// Αναγνώριση της τάξης
if (chaptersDiv.classList.contains('js-chapters-agym')) {
    currentClass = 'a-gym';
} else if (chaptersDiv.classList.contains('js-chapters-bgym')) {
    currentClass = 'b-gym';
} else if (chaptersDiv.classList.contains('js-chapters-ggym')) {
    currentClass = 'g-gym';
} else if (chaptersDiv.classList.contains('js-chapters-alyk')) {
    currentClass = 'a-lyk';
} else if (chaptersDiv.classList.contains('js-chapters-blyk')) {
    currentClass = 'b-lyk';
} else if (chaptersDiv.classList.contains('js-chapters-glyk')) {
    currentClass = 'g-lyk';
}

const subject = new URLSearchParams(window.location.search).get('subject');

// Δημιουργία των κεφαλαίων της συγκεκριμένης τάξης
chapters.forEach((chapter) => {

    if (
        currentClass &&
        chapter.class === currentClass &&
        (!subject || chapter.subject === subject)
    ) {

        chaptersHTML += `
            <div class="chapter js-${chapter.id}">

                <span class="chapter-name">
                    ${chapter.name}
                </span>

                <div class="chapter-buttons">

                    <a class="theory js-theory-${chapter.id}"
                       href="/theory/theory_html/th-${chapter.id}.html">
                        ΘΕΩΡΙΑ
                    </a>

                    <a class="exercises js-exercises-${chapter.id}"
                       href="/exercises/exercises_html/ex-${chapter.id}.html">
                        ΑΣΚΗΣΕΙΣ
                    </a>

                </div>

            </div>
        `;
    }
});

chaptersDiv.innerHTML = chaptersHTML;