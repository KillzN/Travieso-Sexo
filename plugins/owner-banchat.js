let handler = async (m) => {

    global.db.data.chats[m.chat].isBanned = true
    conn.reply(m.chat, `*${xowner} Travieso se desactivó para este chat.*`, m)

}
handler.help = ['banchat']
handler.tags = ['owner']
handler.command = /^banchat|desactivar|banearchat$/i
handler.admin = false;
//handler.rowner = true

export default handler