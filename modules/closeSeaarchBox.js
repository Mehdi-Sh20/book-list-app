
import { inputSearch } from "./dom.js";

const clearBtn = document.querySelector('.clear-btn');

inputSearch.addEventListener('input', () => {

  clearBtn.style.display = inputSearch.value.trim() ? 'block' : 'none';

});

clearBtn.addEventListener('click', () => {

  inputSearch.value = '';
  inputSearch.focus();

  inputSearch.dispatchEvent(new Event('input'));
  
});
