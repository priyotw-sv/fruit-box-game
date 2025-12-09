# fruit-box-game

Bisa dimainin di [sini](https://fruit-box-inspired-versus.netlify.app/)

Code-nya diketikkin gemini, biar bisa main versus aja pake angka yang sama. <br>
nyontek: https://en.gamesaien.com/game/fruit_box/ <br>
link gemini: https://gemini.google.com/share/1b1e2290d578 <br>

## What I Learn
- deploy di netlify
- WebRTC & PeerJS bisa dipake buat ngehubungin dua komputer (perlu belajar lagi sih biar bisa beneran makenya ga cuma minta gemini buatin doang)
- Turn Server. Karena for some reason pas nyoba ada komputer B yang gamau connect kalo hostnya komputer A, jadi harus pake Turn Server. 
- WebRTC tukeran IP jadi bisa jadi bahaya kalo main sama stranger. Kayaknya dari Gemini sih katanya Turn Server bisa ngatasin ini, tapi bedanya apa ya kalo dibanding langsung ada satu server yang jadi penengah aja?
- Jangan langsung deploy di production terus di netlify. ternyata costnya gede wk.

## To do list
- Gimana kalo hostnya pergi, hostnya bisa ganti ke player lain
- ~Ngasih default name Host / Player 1 / Player 2 kalo pemain ga masukkin nama~
- ~Benerin RoomID supaya dikit aja jangan pake id hasil generate peerJS langsung~
- ~Mobile Version: adsnya jadi di atas dan bawah. bisa diklik pake touch screen juga jadi eventnya jangan mouseup, mousedown, etc doang.~
- ~leaderboard dibikin top 3 aja di atas board gamess-nya, jadi kanan kiri bisa jadi dummy ads~
- ~leaderboard lengkap dipindah ke bawah supaya bisa discroll~
