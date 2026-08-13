
		const aEl = document.getElementById('a');
		const bEl = document.getElementById('b');
		const opEl = document.getElementById('op');
		const out = document.getElementById('out');
		document.getElementById('calc').addEventListener('click', () =>{
			const a = parseFloat(aEl.value);
			const b = parseFloat(bEl.value);
			if (Number.isNaN(a) || Number.isNaN(b)) { out.textContent = 'Result: Enter valid numbers'; return }
			let r;
			switch(opEl.value){
				case 'add': r = a + b; break;
				case 'sub': r = a - b; break;
				case 'mul': r = a * b; break;
				case 'div': r = b === 0 ? 'Error: divide by zero' : a / b; break;
				case 'pow': r = Math.pow(a,b); break;
			}
			out.textContent = 'Result: ' + r;
		});
	