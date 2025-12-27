import express from "express"
import cors from "cors"
import { promises as fs } from "fs"

const ITEMS_PER_PAGE = 10
const numbers = new Array( 100 ).fill( null ).map( ( _, i ) => i + 1 )

const app = express()

app.use( cors() )

app.get( "/photos", async ( req, res ) => {

	const page = ( req.query.page || 1 ) - 0
	const ipp = ( req.query.ipp || ITEMS_PER_PAGE ) - 0
	const albumId = req.query.albumId || null

	try {

		let data = JSON.parse( await fs.readFile( "./photos.json", "utf8" ) )

		if ( albumId ) {

			data = data.filter( item => item.albumId === albumId - 0 )
		}

		data = data.slice(
			( page - 1 ) * ipp,
			( page - 1 ) * ipp + ipp
		)

		z
	}
	catch( error ) {

		res.status( 500 ).end()

		return
	}
} )

app.listen( 3_000, () => console.info( 3_000 ) )