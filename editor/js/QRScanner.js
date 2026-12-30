import QrScanner from 'https://cdn.jsdelivr.net/npm/qr-scanner@1.4.2/qr-scanner.min.js';

export function QRScanner( editor ) {

	const button = document.createElement( 'button' );
	button.textContent = 'Skeniraj QR';
	button.style.cssText = 'position:fixed;left:10px;bottom:10px;z-index:1000;padding:10px';

	const video = document.createElement( 'video' );
	video.style.cssText = 'position:fixed;left:10px;bottom:60px;width:260px;z-index:1000;display:none';

	document.body.append( video, button );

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

		scanner.stop();
		video.style.display = 'none';

	}

	button.onclick = async () => {

		if ( video.style.display === 'block' ) return stop();

		video.style.display = 'block';

		try {

			await scanner.start();

		} catch ( error ) {

			stop();
			alert( 'Kamera nije dostupna: ' + error );

		}

	};

}