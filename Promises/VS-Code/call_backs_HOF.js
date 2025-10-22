function gun() {
    return 'Ak 47'
}
function bullet() {
    return '16mm'
}


function loader(gun, bullet) {
    console.log(`${bullet()} is loaded to ${gun()}`)
}

loader(gun, bullet)