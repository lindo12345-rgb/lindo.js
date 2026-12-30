import QrScanner from 'https://cdn.jsdelivr.net/npm/qr-scanner@1.4.2/qr-scanner.min.js';

export function QRScanner( editor ) {

	const button = document.createElement( 'button' );
	button.textContent = 'Skeniraj QR';
	button.style.cssText = 'position:fixed;left:10px;bottom:10px;z-index:10000;padding:14px';

	const box = document.createElement( 'div' );
	box.style.cssText = 'position:fixed;left:10px;bottom:70px;width:260px;z-index:10000;display:none';

	const video = document.createElement( 'video' );
	video.style.width = '100%';
	video.playsInline = true;

	box.append( video );
	document.body.append( box, button );

	let active = false;

	const scanner = new QrScanner( video, result => {

		stop();
		findPart( result.data.trim() );

	}, { preferredCamera: 'environment', returnDetailedScanResult: true } );

	function findPart( code ) {

		const part = editor.scene.getObjectByName( code );

		if ( ! part ) {

			alert( 'Deo nije pronađen: ' + code );
			return;

		}

		editor.select( part );
		editor.focus( part );

	}

	function stop() {

		active = false;
		scanner.stop();
		box.style.display = 'none';
		button.textContent = 'Skeniraj QR';

	}

	button.onclick = async () => {

		if ( active ) return stop();

		active = true;
		box.style.display = 'block';
		button.textContent = 'Zatvori kameru';

		try {

			await scanner.start();

		} catch ( error ) {

			stop();
			alert( 'Kamera nije dostupna: ' + error );

		}

	};

}