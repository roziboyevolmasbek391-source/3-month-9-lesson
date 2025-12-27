import "./main.css"

const container = document.getElementById( "root" )

main()

async function main() {

	const url = new URL( location.href )

	const page = ( url.searchParams.get( "page" ) || 1 ) - 0

	// 

	const photos = await ( await fetch( `http://localhost:3000/photos?page=${ page }` ) ).json()

	console.log( photos )

	const ul = createPaginationButtons( 10, page, 10 )
	container.appendChild( ul )
}

function createPaginationButtons( countOfPages, currentPage, countOfTotalPages ) {

	const ul = document.createElement( "UL" )
	ul.className = "pagination"

	{
		const li = document.createElement( "LI" )
		const button = document.createElement( "button" )
		button.textContent = "Prev"

		li.appendChild( button )
		ul.appendChild( li )

		button.onclick = () => {

			if ( currentPage > 1 ) {

				location.href = `http://localhost:5173/?page=${ currentPage - 1 }`
			}
		}

		if ( currentPage === 1 ) {

			button.setAttribute( "disabled", "true" )
		}
	}

	for ( let i = 1; i <= countOfPages; i++ ) {

		const li = document.createElement( "LI" )
		const button = document.createElement( "button" )

		if ( currentPage === i ) {

			button.className = "current"
		}

		button.textContent = i

		button.onclick = () => {

			location.href = `http://localhost:5173/?page=${ i }`
		}

		li.appendChild( button )
		ul.appendChild( li )
	}

	{
		const li = document.createElement( "LI" )
		const button = document.createElement( "button" )
		button.textContent = "Next"

		li.appendChild( button )
		ul.appendChild( li )

		button.onclick = () => {

			if ( currentPage < countOfTotalPages ) {

				location.href = `http://localhost:5173/?page=${ currentPage + 1 }`
			}
		}

		if ( currentPage >= countOfTotalPages ) {

			button.setAttribute( "disabled", "true" )
		}
	}

	return ul
}