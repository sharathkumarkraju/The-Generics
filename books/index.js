 (function () {
            const list = document.getElementById('rotatorList');
            const prev = document.querySelector('.rot-prev');
            const next = document.querySelector('.rot-next');

            let items = Array.from(list.children);
            const firstClone = items[0].cloneNode(true);
            const lastClone = items[items.length - 1].cloneNode(true);


            list.appendChild(firstClone);
            list.insertBefore(lastClone, items[0]);

            let allItems = Array.from(list.children);
            let idx = 1;

            function setTranslate(i) { list.style.transform = `translateX(-${i * 100}%)`; }
            setTranslate(idx);


            function enableTransition() { list.style.transition = 'transform 0.45s cubic-bezier(.2,.9,.2,1)'; }
            function disableTransition() { list.style.transition = 'none'; }

            function moveNext() {
                enableTransition(); idx++; setTranslate(idx);
                if (idx >= allItems.length - 1) { setTimeout(() => { disableTransition(); idx = 1; setTranslate(idx); }, 470); }
            }

            function movePrev() {
                enableTransition(); idx--; setTranslate(idx);
                if (idx <= 0) { setTimeout(() => { disableTransition(); idx = allItems.length - 2; setTranslate(idx); }, 470); }
            }

            let autoTimer = null;

            function startAuto() { stopAuto(); autoTimer = setInterval(moveNext, 5000); }

            function stopAuto() { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } }

            next.addEventListener('click', () => { moveNext(); startAuto(); });

            prev.addEventListener('click', () => { movePrev(); startAuto(); });

            const rotatorWrap = document.querySelector('.top-rotator .container');
            rotatorWrap.addEventListener('mouseenter', stopAuto);
            rotatorWrap.addEventListener('mouseleave', startAuto);

            startAuto();

            window.addEventListener('resize', () => { });


        })();