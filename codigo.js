   const pickBtn = document.getElementById('pickBtn');
      const resetBtn = document.getElementById('resetBtn');
      const resultEl = document.getElementById('result');
      const countEl = document.getElementById('count');

      function getNames(){
        const names = [];
        for(let i=1;i<=7;i++){
          const v = document.getElementById('name'+i).value.trim();
          if(v) names.push(v);
        }
        return names;
      }

      function updateCount(){
        countEl.textContent = getNames().length;
      }

      
      function pickRandom(){
        const names = getNames();
        if(names.length === 0){
          resultEl.hidden = false;
          resultEl.textContent = 'Por favor ingresa al menos un nombre.';
          resultEl.style.background = 'linear-gradient(90deg,#fff4f4,#fff)';
          return;
        }
        
        const idx = Math.floor(Math.random() * names.length);
        const chosen = names[idx];
        resultEl.hidden = false;
        resultEl.style.background = 'linear-gradient(90deg,#ecfccb,#f8fafc)';
        resultEl.textContent = `Nombre elegido: ${chosen}`;
        //añade al historial 
        addToHistory(chosen);
      }

      // Limpiar
      function clearAll(){
        for(let i=1;i<=7;i++) document.getElementById('name'+i).value = '';
        resultEl.hidden = true;
        updateCount();
      }

      // Eventos
      document.getElementById('namesForm').addEventListener('input', updateCount);
      pickBtn.addEventListener('click', pickRandom);
      resetBtn.addEventListener('click', clearAll);

      // Historial
      const historyList = document.getElementById('historyList');
      const clearHistoryBtn = document.getElementById('clearHistoryBtn');

  const history = [];

      function renderHistory(){
        historyList.innerHTML = '';
        // mostrar más recientes arriba
          for(let i = history.length - 1; i >= 0; i--) {
            const entry = history[i];
            const li = document.createElement('li');
            li.style.padding = '.45rem .6rem';
            li.style.borderBottom = '1px solid #eef2ff';
            // mostrar nombre y fecha (DD/MM/YYYY)
            const dateSpan = document.createElement('span');
            dateSpan.style.color = '#64748b';
            dateSpan.style.fontSize = '.85rem';
            dateSpan.style.marginLeft = '.6rem';
            dateSpan.textContent = entry.date;

            const nameSpan = document.createElement('span');
            nameSpan.textContent = entry.name;

            li.appendChild(nameSpan);
            li.appendChild(dateSpan);
            historyList.appendChild(li);
          }
      }

      function addToHistory(name){
        // fecha local en formato DD/MM/YYYY
        const now = new Date();
        const day = String(now.getDate()).padStart(2,'0');
        const month = String(now.getMonth()+1).padStart(2,'0');
        const year = now.getFullYear();
        const dateStr = `${day}/${month}/${year}`;

        history.push({ name, date: dateStr });
        renderHistory();
        // marcar visualmente el nuevo elemento (primero de la lista)
        if(historyList.firstChild){
          historyList.firstChild.style.background = 'linear-gradient(90deg,#fff7ed,#fff)';
        }
      }

      function clearHistory(){
        history.length = 0;
        renderHistory();
      }

      clearHistoryBtn.addEventListener('click', clearHistory);

      // Inicializar contador
      updateCount();