function makeAlbum(artist:string, albumTitle:string, tracks?:number) 
{
    let album: {
        artist: string;
        albumTitle: string;
        tracks?: number;
    } = {
        artist: artist,
        albumTitle: albumTitle
    };
    if (tracks !== undefined) {
        album.tracks = tracks;
    }
    return album;
}

const album1 = makeAlbum("Atif Aslam", "Doorie");
const album2 = makeAlbum("Astrid S", "Astrid S");
const album3 = makeAlbum("Linkin Park", "Hybrid Theory", 12);

console.log(album1);
console.log(album2);
console.log(album3);