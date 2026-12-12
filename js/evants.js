     function makeYello(params) {
            document.body.style.backgroundColor = 'yellow'
        }
        function makeRed(params) {
            document.body.style.backgroundColor = 'red'
        }


        const btnMakeBlue =  document.getElementById('btn-make-blue')
        btnMakeBlue.onclick = function makeblue(params) {
            document.body.style.backgroundColor = 'blue'
            
        }

        document.getElementById('btn-make-green').addEventListener('click', function makeGreen(params){
            document.body.style.backgroundColor = 'green'
        }) 