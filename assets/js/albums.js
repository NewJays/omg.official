/*
  오마이가스레인지 앨범 데이터 파일 v4.1

  이 파일은 JSON 형태의 JavaScript 데이터입니다.
  - 웹사이트는 이 파일을 그대로 읽습니다.
  - tools/album_manager.py GUI 편집기도 이 파일을 읽고 저장합니다.

  아이콘은 SVG뿐 아니라 PNG, JPG, JPEG, WEBP도 사용할 수 있습니다.
  서비스 아이콘을 교체하려면 services[].icon 경로를 바꾸거나 같은 파일명으로 덮어쓰세요.

  링크 입력 위치
  - 앨범 전체 링크: albums[].albumLinks.{serviceId}
  - 곡 바로가기 링크: albums[].tracks[].links.{serviceId}
  - 곡별 뮤직비디오 링크: albums[].tracks[].videoLinks.{serviceId}
  - 가사: albums[].tracks[].lyrics
*/
window.OHMYGASRANGE_SITE = {
  "version": "4.1.0",
  "contactEmail": "omg.official@byul.me",
  "project": {
    "nameKo": "오! 마이 가스레인지",
    "nameEn": "Oh! My Gasrange",
    "image": "assets/images/project.jpg"
  },
  "services": [
    {
      "id": "youtubeTopic",
      "label": "YouTube Topic",
      "short": "YT",
      "icon": "assets/images/services/youtube-topic.png"
    },
    {
      "id": "youtubeMusic",
      "label": "YouTube Music",
      "short": "YM",
      "icon": "assets/images/services/youtube-music.png"
    },
    {
      "id": "apple",
      "label": "Apple Music",
      "short": "AM",
      "icon": "assets/images/services/apple-music.png"
    },
    {
      "id": "spotify",
      "label": "Spotify",
      "short": "SP",
      "icon": "assets/images/services/spotify.png"
    },
    {
      "id": "flo",
      "label": "FLO",
      "short": "FL",
      "icon": "assets/images/services/flo.png"
    },
    {
      "id": "vibe",
      "label": "Naver VIBE",
      "short": "VB",
      "icon": "assets/images/services/vibe.png"
    },
    {
      "id": "bugs",
      "label": "Bugs",
      "short": "BG",
      "icon": "assets/images/services/bugs.png"
    },
    {
      "id": "melon",
      "label": "Melon",
      "short": "ML",
      "icon": "assets/images/services/melon.png"
    },
    {
      "id": "genie",
      "label": "Genie Music",
      "short": "GN",
      "icon": "assets/images/services/genie.png"
    }
  ],
  "albums": [
    {
      "id": "jansori",
      "type": "정규 1집",
      "title": "잔소리",
      "titleEn": "Jansori",
      "status": "released",
      "statusLabel": "발매 완료",
      "releaseDate": "2025.07.27",
      "genre": "일렉트로니카, 발라드",
      "trackCount": "8곡",
      "cover": "assets/images/albums/jansori-cover.jpg",
      "booklet": "assets/images/albums/jansori-booklet.jpg",
      "description": "밥을 잘 먹지 않는 아이에게 잔소리를 하다가 지쳐서 잔소리를 스마트폰으로 녹음 해서 반복재생을 하던 것으로부터 시작되어 가족들끼리 재밌게 즐길 수 있도록 앨범 프로젝트로 진행하게 되었습니다.",
      "tags": [
        "Regular Album",
        "Released",
        "8 Tracks",
        "Global Streaming"
      ],
      "albumLinks": {
        "youtubeTopic": "https://www.youtube.com/playlist?list=OLAK5uy_lAQuyDP0XuAKzdx2gRXWGpsVW4LPPCFRo",
        "youtubeMusic": "https://music.youtube.com/playlist?list=OLAK5uy_lngUzl4PI5jb3_OAWYmPawlpkq9c5N4G8",
        "apple": "https://music.apple.com/kr/album/jansori/1828367407",
        "spotify": "https://open.spotify.com/album/5iYmNwdTyH6mQShXQotzBJ",
        "flo": "https://www.music-flo.com/detail/album/441033224/albumtrack",
        "vibe": "https://vibe.naver.com/album/34665576",
        "bugs": "https://music.bugs.co.kr/album/4123966",
        "melon": "https://www.melon.com/album/detail.htm?albumId=11941081",
        "genie": "https://www.genie.co.kr/detail/albumInfo?axnm=86546494"
      },
      "tracks": [
        {
          "title": "밥먹었송",
          "lyrics": "삼켰어? 삼켰어? 그쯤 되면 삼켜도 돼.\n하랑이 밥 먹이기 대작전~ 가즈아!\n\n씹고 있어? 삼켰어? 그쯤되면 삼켜도 돼.\n(똑바로 앉아. 다리 내리고 앉아. 제발)\n씹고있어? 삼켰어? 어디가? 탈출금지! 가만히 앉아서 좀 먹어!\n\n씹고 있어? 삼켰어? 다 삼켰으면 또 먹어.\n오 마이 가스레인지. 밥 좀 잘먹자. 제발.\n씹고 있어? 삼켰어? 고기 먹었어?\n씹고 있어? 삼켰어? 시금치 먹었어?\n\n장난감 그만 만지고 밥 먹는데 집중해 집중!\n이제 초등학생인데, 스스로 좀 떠먹자.\n에휴~! 안되겠다. 엄마! 신동희 선생님한테 전화좀 하세요!\n아니면 밥 먹는 학원, 황소 학원을 보낼까요?\n거긴 레벨 테스트가 피자 한판 다 먹기래.\n\n골고루 먹어.\n피자도 좀 먹어.\n햄버거도 먹어. 스파게티도 좀 먹어. 다른 애들은 다 잘먹는데 너는 왜 안먹니.\n한번은 맛 봐야 되지 않겠어?\n지호 좀 본 받아. 벌써 다 먹고 씻고 꿈나라 여행중.\n\n이건 잔소리가 아니야.\n하나부터 열까지 다 널 위한 소리.\n키가 크려면 밥을 먹어야지.\n언제 클래? 밥 먹어야 키가 크지!\n\n씹고있어? 삼켰어? 밥먹은지 두 시간째야.\n이제 열번 남았어.\n자꾸 줄여 달라고 하지마.\n안 돼. 못 줄여줘.\n\n씹고있어? 삼켰어? 밥먹은지 두시간 반째야.\n이제 아홉번 남았어.\n더는 못 줄여줘. 아이쿠 이게 뭐야. 저녁 먹을 시간이잖아?",
          "links": {
            "youtubeTopic": "https://youtu.be/O4UAuG4pmQc?si=ywV5ACuEC38MyJdI",
            "youtubeMusic": "https://music.youtube.com/watch?v=O4UAuG4pmQc&si=iarS-qlYtp94jgwx",
            "apple": "https://music.apple.com/kr/song/%EB%B0%A5%EB%A8%B9%EC%97%88%EC%86%A1/1828367408",
            "spotify": "https://open.spotify.com/track/4MVKmSCcDsTEqSglQWCY9J?si=3fe25899183e4044",
            "flo": "https://www.music-flo.com/detail/track/548977834/details",
            "vibe": "https://vibe.naver.com/track/95339451",
            "bugs": "https://music.bugs.co.kr/track/6328302",
            "melon": "",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        },
        {
          "title": "방정리송",
          "lyrics": "우리 지금 정리 (정리) 방좀 정리 (당장 정리)\n오마이 가스레인지. Is this 방? or trash bin?\n하랑아 정리해. 우리 지금 방 좀 정리해.\n\n아이쿠, 이것이 무슨 난리람?\n육이오 때 난리는 난리도 아니네.\n바닥엔 인형, 신발, 공주님 드레스가 먼지 뒤집어쓰고 있고,\n반짝 반짝 반짝이는 자꾸만 발에 달라붙어.\n지금 당장 정리해. 정리하지 않으면 장난감 요정이 다 가져간다.\n\n장난감 요정? 에이, 그런게 어딨어~?\n\n인형은 예쁘게 줄 세워, 폴라포 껍질은 쓰레기통으로, 윙크와 태블릿은 충전해.\n머리핀은 문걸이에 찰칵. 퍼즐 조각은 빠짐없이 지퍼백.\n색연필, 싸인펜, 연필, 지우개는 필통 속으로 제자리를 찾아가.\n반짝이 스티커는 종이류로 즉시 귀환.\n방 정리 망설이면 로봇청소기가 다 낚아채 간다.\n\n우리 지금 정리 (정리) 방좀 정리 (당장 정리)\n쓰레기는 쓰레기통에, 분리수거해.\n깨끗한 지구를 위해 함께해.\n\n드디어 바닥이 보이기 시작했어\n이제서야 걸어다닐 수가 있어.\n바닥이 드러날 때 숨이 확 트이잖아.\n엄마 아빠 박수 소리 들려 Clap! Clap!\n이제 두 손 탁탁 털고 일어나 봐.\n번쩍이는 네방, 완벽한 책상, 책꽃이에 책.\n이제서야 하랑이는 하랑이 방의 공주님.\n반짝반짝 깨끗해진 네 방, 놀 시간은 지금부터.",
          "links": {
            "youtubeTopic": "https://youtu.be/Vlq4sPaSy1s?si=yYZO3oxa-uWORkNs",
            "youtubeMusic": "https://music.youtube.com/watch?v=Vlq4sPaSy1s&si=gAJC2lj1kmYZ6uZY",
            "apple": "https://music.apple.com/kr/song/%EB%B0%A9%EC%A0%95%EB%A6%AC%EC%86%A1/1828367409",
            "spotify": "https://open.spotify.com/track/62O1bnKHKnESmNsxUbYJal?si=960626314ff54228",
            "flo": "https://www.music-flo.com/detail/track/548977835/details",
            "vibe": "https://vibe.naver.com/track/95339452",
            "bugs": "https://music.bugs.co.kr/track/6328303",
            "melon": "",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        },
        {
          "title": "눈높이송",
          "lyrics": "예아!\n눈높이 했어? 눈높이?\n오마이 가스레인지 오늘이 벌써 금요일인데...\n도대체 몇장? 몇장이나 남은거야.\n이런 쿠씨 팝씨 학씨.\n\n자기에 일은 스스로 하자\n알아서 척척척 척척척 척척척\n아~차차! 이건 재능교육이지~\n\n하랑아 눈높이 하자\n국어 했어? 수학 했어? 영어 했어?\n제발 낮에 좀 해놔!\n일 더하기 일은? 눈높이\n이 더하기 이는? 눈높이\n삼 더하기 삼은? 눈높이 눈눈눈높이 눈눈눈높이\n\n아휴 안되겠다~ 자기 네이버 지도좀 들어가봐요.\n학원 등록 고고씽?\n국영수 교과서 위주로 고고씽!\n\n일 더하기 일은? 눈높이\n이 더하기 이는? 눈높이\n눈눈눈높이 눈눈눈높이\n\n눈누난난나 눈누난나\n신나는 눈높이\n눈누난나 쿠씨 팝씨 학씨\n신나는 눈높이\n\n눈누난난나 눈누난나\n신나는 눈높이\n눈누난나 쿠씨 팝씨 학씨\n신나는 눈높이\n\n눈누난난나 눈누난나\n신나는 눈높이\n눈누난나 쿠씨 팝씨 학씨\n신나는 눈높이\n\n눈누난난나 눈누난나\n신나는 눈높이\n눈누난나 쿠씨 팝씨 학씨\n신나는 눈높이",
          "links": {
            "youtubeTopic": "https://youtu.be/W4soAdj5ZTQ?si=C2MOJPkP_tYaWyi7",
            "youtubeMusic": "https://music.youtube.com/watch?v=W4soAdj5ZTQ&si=oM0MJIGO-fiQDKAe",
            "apple": "https://music.apple.com/kr/song/%EB%88%88%EB%86%92%EC%9D%B4%EC%86%A1/1828367412",
            "spotify": "https://open.spotify.com/track/192ddGO93kampQULUhmIMM?si=99219c9d12b2462b",
            "flo": "https://www.music-flo.com/detail/track/548977836/details",
            "vibe": "https://vibe.naver.com/track/95339453",
            "bugs": "https://music.bugs.co.kr/track/6328304",
            "melon": "",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        },
        {
          "title": "치카송",
          "lyrics": "치~ 카~ 해~ 치카치카\n\n하랑아 치카해\n우리 지금 치카해. 당장 치카해!\n치카 치카 양치질, 신나는 세균 박멸~\n지금 당장 치카하지 않으면 마트는 없어,\n에버랜드도 없어, 선물도 없어.\n\n오 마이 가스레인지\n아직도 치카하지 않고 있는 거니?\n지금 당장 치카하지 않으면 치과 예약 고고씽~\n\n아이쿠, 이것이 무슨 냄새람?\n아빠, 하랑이 입에서 이상한 냄새가 나요.\n일루 와서 냄새 좀 맡아보세요.\n\n입 냄새 장난 아니야! 아빠 숨 참고 있다!\n지금 당장 치카하지 않으면~\n태블릿은 없어~ TV도 없어~\n있는 거라곤 슈팅스타 대신 치태스타~\n윗니 아랫니 치카 치카, 안쪽 바깥쪽 치카 치카\n무찌르자 충치균\n무찌르자 Streptococcus Mutans\n\n오 마이 가스레인지\n아직도 치카하지 않고 있는 거니?\n그만 미루고 어서 가서 치카해\n지금 당장 치카하지 않으면~ 치과 예약 고고씽~\n\n자기! 네이버 예약 들어가봐요~\n\n토요일 오후에 할까?\n그래, 토요일 고고씽\n\n아니~! 엄마~! 지금 치카하러 가잖아!!",
          "links": {
            "youtubeTopic": "https://youtu.be/yTz_d3_dQp4?si=uwG1VonRqwY6_8pk",
            "youtubeMusic": "https://music.youtube.com/watch?v=yTz_d3_dQp4&si=ke0MDCaqj74hOA2O",
            "apple": "https://music.apple.com/kr/song/%EC%B9%98%EC%B9%B4%EC%86%A1/1828367414",
            "spotify": "https://open.spotify.com/track/2ryHweGiSSgSuoZdYihcJ9?si=0b32bb7d44964b0d",
            "flo": "https://www.music-flo.com/detail/track/548977837/details",
            "vibe": "https://vibe.naver.com/track/95339454",
            "bugs": "https://music.bugs.co.kr/track/6328305",
            "melon": "",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        },
        {
          "title": "키즈카페송",
          "lyrics": "Jump, I wanna Jump, I wanna jump jump!\n\n앞에 있는 trampoline에 올라가~\n한 자리에 두 명, 두 자리에 네 명~\nJump 뛰며 땀에 젖습니다~\n머리 젖습니다~ 옷도 젖습니다~\n엄마, 하랑이, 수호, 지호, 다 땀에 젖습니다.\n위로! 아래로! 위로! 아래로! ah one ah one ah one two three~\n키키 키키 키키킥 웃음 소리 끊이질 않는 여기는 키즈카페, 키키키즈카페~\n\nJumping Jumping everybody~\nJumping Yeah! Jumping! Jumping! 다 같이 뛰어 뛰어\nJumping Jumping everybody~\nJumping Jumping 다 같이 뛰어 뛰어\n\nTrampoline 위에서 bounce bounce~\n내 심장도 리듬에 맞춰 bounce bounce~\n너무 짜릿해, 두근두근 I love 키즈카페!\nah one ah one ah one two three four~\n\nOh oh oh oh oh\n오빤 키즈카페 스타일~\n키즈카페 스타일~\neh eh eh eh\n언닌 키즈카페 스타일~\n키즈카페 스타일~\n언니, 오빠, 친구, 동생, 모두 키즈카페 스타일~\n\n뛸 준비 됐어? 뛰어!\n\n엄마, 목말라. 피규어 음료수 주세요.\n오 마이 가스레인지, 저번에 사줬잖아. 하나만 사는 거야.\n\n아, 음료 아, 음료 아, 음료 들어간다 쭉쭈쭉쭈쭉 쭉쭈쭉쭈쭉\n다 마셨으면 다시 가서 놀아볼까?\n\nAre you ready?\nJumping Jumping everybody~\nJumping Jumping 다 같이 뛰어 뛰어 eh eh eh eh eh\n\n엄마, 아빠 다같이 신나게 뛰어 뛰어~\n학원, 숙제, 출근 걱정 모두 잠시 잊어버리고~\n\nJump, I wanna Jump, I wanna jump jump!\n\nOh oh oh oh oh\n오빤 키즈카페 스타일~\n키즈카페 스타일~\neh eh eh eh\n언닌 키즈카페 스타일~\n키즈카페 스타일~\n키즈카페 스타일~",
          "links": {
            "youtubeTopic": "https://youtu.be/c0mF3gyKFcg?si=fqkTkxRr40W7zD53",
            "youtubeMusic": "https://music.youtube.com/watch?v=c0mF3gyKFcg&si=oNuGpruZPzXz6FjD",
            "apple": "https://music.apple.com/kr/song/%ED%82%A4%EC%A6%88%EC%B9%B4%ED%8E%98%EC%86%A1/1828367415",
            "spotify": "https://open.spotify.com/track/4PVkkDL2kujKjiaxPFuDaD?si=7458d11b0e0b42c6",
            "flo": "https://www.music-flo.com/detail/track/548977838/details",
            "vibe": "https://vibe.naver.com/track/95339455",
            "bugs": "https://music.bugs.co.kr/track/6328306",
            "melon": "",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        },
        {
          "title": "물놀이송",
          "lyrics": "Fun fun water fun! It's summer~~!\n뛰어들어~ 여름 속으로!\nJump into summer!\n파도 타고 Jump! 우리만의 축제를 시작해!\n스노클끼고 물고기 속으로 dive!\n\n모든 걱정은 멀리 던져 버리고\n지금 이 순간만 즐겨봐\n우리 가족 함께라면 어디든 Paradise\n영원히 기억할 이 여름날~\n\nSplash splash water fun! It's summer~~!\n뛰어들어~ 워터파크로~\nJump into summer!\n너무 신나고 짜릿해~ 워터 슬라이드 슝슝슝~\n튜브 타고 둥둥둥!\n\n모든 숙제, 과제, 이메일은 던져 버리고~\n지금 이 순간만 즐겨봐\n너와 함께면 어디든 Paradise\n영원히 기억할 이 여름날~\n\n압축! 응축! 팽창! 증발! 캐리어 선생님과 함께~\n달콤한 아이스크림, 시원한 음료수 한잔하며!\n무더위를 잠시 털어버리고 즐기자 오늘을~\n\nJump! 여름 속으로 Splash!\n\n물놀이의 축제 속으로 신나게 뛰어놀아\n우리가 만드는 여름의 추억~!",
          "links": {
            "youtubeTopic": "https://youtu.be/Zu6xo7dgJr4?si=XXURxlRvjXp2yYyk",
            "youtubeMusic": "https://music.youtube.com/watch?v=Zu6xo7dgJr4&si=8CoNjX7FDGpf_ZW8",
            "apple": "https://music.apple.com/kr/song/%EB%AC%BC%EB%86%80%EC%9D%B4%EC%86%A1/1828367416",
            "spotify": "https://open.spotify.com/track/1LADTlRRV4wFl8UmiQ0hf0?si=712b25fbbb27448d",
            "flo": "https://www.music-flo.com/detail/track/548977839/details",
            "vibe": "https://vibe.naver.com/track/95339456",
            "bugs": "https://music.bugs.co.kr/track/6328307",
            "melon": "",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        },
        {
          "title": "수고했송",
          "lyrics": "오늘 하루, 학교를 마치고,\n학원을 마치고,\n혼자서 긴 하루를 헤쳐나갔을 너.\n그런 너에게 해 주고 싶은 말.\n오늘 하루도 수고했어.\n\n아빠 몇 시에 오냐고 묻는 너에게,\n빠르면 아홉 시라고 답하는 아빠.\n그럼 엄마는 몇 시냐고 또 묻는 네게,\n엄마도 아홉 시라 답할 수밖에 없던 엄마.\n그럼에도 어제, 오늘 잘 지내준 네게,\n정말 고맙고 미안해.\n\n잠자리에 들기 전,\n오늘은 무슨 꿈 꿀 거냐고 묻는 너에게,\n우리 가족 함께 여행가는 꿈이라고 말하는 아빠,\n사실 매일 같이 행복한 여행을 꿈꿔.\n캠핑장으로, 바다로, 모험 속으로,\n그리고 평범한 하루 속 작은 여행으로,\n우리 가족 하루하루 행복하게 걷자.\n\n엄마도, 아빠도, 우리 딸도 오늘 수고했어.\n더위에도, 눈길에도 매일 하굣길을 지켜 주는\n할머니도 오늘 하루 감사해요.\n도전 같은 시간, 어쩌면 지친 하루였을지도 모를 오늘,\n그 하루를 함께 살아낸 우리 가족.\n정말 수고했어.\n\n내일 또 아침 해가 뜨고,\n계절이 지나가고,\n우리의 시간은 조금씩 쌓여 가겠지.\n그 시간 속에서,\n비록 매일같이 쉬운 날만은 아니겠지만,\n같이 가자, 우리 가족 행복한 내일로.",
          "links": {
            "youtubeTopic": "https://youtu.be/3bk27PHxEr4?si=xRqn1vmIVTHVnnok",
            "youtubeMusic": "https://music.youtube.com/watch?v=Zu6xo7dgJr4&si=rc5Cq94NMzU15ta8",
            "apple": "https://music.apple.com/kr/song/%EC%88%98%EA%B3%A0%ED%96%88%EC%86%A1/1828367417",
            "spotify": "https://open.spotify.com/track/2F75STYv82O3kVD4Z4IxG0?si=e947931f274b48d0",
            "flo": "https://www.music-flo.com/detail/track/548977840/details",
            "vibe": "https://vibe.naver.com/track/95339457",
            "bugs": "https://music.bugs.co.kr/track/6328308",
            "melon": "",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        },
        {
          "title": "자러갔숑",
          "lyrics": "지금은 우리가 잠을 자야 할 시간, 다음에 또 놀아요\n지금은 우리가 잠을 자야 할 시간, 다음에 다시 놀아요\n노는게 제일 좋지만~ 잠을 자야 키가 커요 (잠을 자야 키가 커요)\n\n오 마이 가스레인지~\n어느새 벌써 열두시~\n어떡해, 벌써 열두시네~ 잠에 들기 싫은데~\n마차는 호박으로 돌아가고, 하랑이는 잠들 시간이에요~\n\n조명도, 태블릿도 자러 갔어요~\n모두들 꿈나라 여행을 떠나요~\n\n지금은 우리가 잠을 자야 할 시간, 다음에 또 놀아요\n지금은 우리가 잠을 자야 할 시간, 다음에 다시 놀아요\n\n다음에 다시 놀아요\n다음에 다시 놀아요",
          "links": {
            "youtubeTopic": "https://youtu.be/iJkYajQDrFU?si=yAY8USLGEewl0Adl",
            "youtubeMusic": "https://music.youtube.com/watch?v=iJkYajQDrFU&si=sJJ4rwJHt2bWI9aq",
            "apple": "https://music.apple.com/kr/song/%EC%9E%90%EB%9F%AC%EA%B0%94%EC%88%91/1828367418",
            "spotify": "https://open.spotify.com/track/6cF8WxPniylzuj2n3FEYWP?si=37e80977e0f041ba",
            "flo": "https://www.music-flo.com/detail/track/548977841/details",
            "vibe": "https://vibe.naver.com/track/95339458",
            "bugs": "https://music.bugs.co.kr/track/6328309",
            "melon": "",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        }
      ]
    },
    {
      "id": "merry-christmas",
      "type": "EP 1집",
      "title": "오마이메리크리스마스",
      "titleEn": "Oh! my Merry Christmas - EP",
      "status": "released",
      "statusLabel": "발매 완료",
      "releaseDate": "2026.01.15",
      "sortDate": "2027.01.31",
      "genre": "댄스, 재즈",
      "trackCount": "4곡",
      "cover": "assets/images/albums/merry-cover.jpg",
      "booklet": "assets/images/albums/merry-booklet.jpg",
      "description": "올 여름 정규 잔소리 앨범에 이어, 겨울 시즌을 맞아서, 1년을 손꼽아 겨울이 오기만을 기다리며,\n여름에도 가을에도, 크리스마스 트리 장식을 손수 만들면서 크리스마스를 기다려온 딸 아이의 이야기를 담은\n가족 앨범 프로젝트의 겨울 싱글 앨범입니다.",
      "tags": [
        "EP",
        "Released",
        "4 Tracks",
        "Holiday Mood"
      ],
      "albumLinks": {
        "youtubeTopic": "https://www.youtube.com/playlist?list=OLAK5uy_m_JLz0JZLoGAWHc4QtTje8PUbLOLctoaY",
        "youtubeMusic": "https://music.youtube.com/playlist?list=OLAK5uy_kJYYqCIEEz3CnMRdmYBjLuuOvyd8cDz58",
        "apple": "https://music.apple.com/kr/album/oh-my-merry-christmas-ep/1867121511",
        "spotify": "https://open.spotify.com/album/37a9CzUkmDp7gnbqq5a47c",
        "flo": "https://www.music-flo.com/detail/album/448483353/albumtrack",
        "vibe": "https://vibe.naver.com/album/36245246",
        "bugs": "https://music.bugs.co.kr/album/4138246",
        "melon": "https://www.melon.com/album/detail.htm?albumId=12592723",
        "genie": "https://www.genie.co.kr/detail/albumInfo?axnm=87118485"
      },
      "tracks": [
        {
          "title": "Oh! my 메리크리스마스",
          "lyrics": "Merry Christmas Merry Christmas~\nWe wish your merry Christmas~\n라라 라랄라~\nOh my Christmas very merry Chrismas!\n\n시원한 바람이 두 볼을 스치고,\n명동 거리엔 벌써 예쁜 크리스마스 장식들\n반짝이는 불빛들, 그리고 캐롤 함께 찾아오는\n벌써 이미 Christmas\n\n엄마 아빠 두손 꼭 잡고 트리 장식을 사러 가요~\n(아빠손도 꼭 잡아줘야해~)\n\n일년을 손 꼽아 기다려온 크리스마스 트리 장식하는 날.\n올해는 어떤 구슬, 장식을 걸어 볼까?\n\n아빠는 산타할아버지에게 영상통화를 걸어요~\n할아버지~ 우리 딸 올 해도 학교 잘 다녔어요~ 꼭 선물 주세요!\n\nOh~ Oh! Very Merry Christmas~\n새하얀 눈송이 사이로 예쁜 불빛이 온 세상을 밝히면,\n가족들과 친구들과 온기를 나누며,\n그대에게도 마음 전해보아요!\nWe are loving, now we are shining merry Christmas!\n\nOh my Christmas, peaceful (peaceful) merry Christmas.\n일년을 기다려온 크리스마스~\nOh~ Oh! Very Merry~ Christmas!\nOh~ Merry Christmas~ Oh! Merry Christmas!\n라 랄라~\nMerry Christmas~ Oh my Christmas merry Christmas!",
          "links": {
            "youtubeTopic": "https://youtu.be/T1Glqd_rKQQ?si=FS9FgDwvddXE6ndE",
            "youtubeMusic": "https://music.youtube.com/watch?v=T1Glqd_rKQQ&si=nY3MGfgwzg7GHfZU",
            "apple": "https://music.apple.com/kr/song/oh-my-merry-christmas/1867121512",
            "spotify": "https://open.spotify.com/track/6ZhiIYASapmkZmGVfrIsq4?si=5fd391b1e7a642d4",
            "flo": "https://www.music-flo.com/detail/track/569692878/details",
            "vibe": "https://vibe.naver.com/track/100168144",
            "bugs": "https://music.bugs.co.kr/track/6405763",
            "melon": "",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        },
        {
          "title": "Oh! my 메리크리스마스 (Jazz Mix Ver.)",
          "lyrics": "Instrumental Track",
          "links": {
            "youtubeTopic": "https://youtu.be/WYIyzeQzex0?si=zZvCZXZXNrQswEWY",
            "youtubeMusic": "https://music.youtube.com/watch?v=WYIyzeQzex0&si=LMVT5iY8Hpm1f4Hc",
            "apple": "https://music.apple.com/kr/song/oh-my-merry-christmas-jazz-mix-version/1867121514",
            "spotify": "https://open.spotify.com/track/0RK3BAqCbU4ogeECEvflVU?si=c56a76e6e4c74926",
            "flo": "https://www.music-flo.com/detail/track/569692879/details",
            "vibe": "https://vibe.naver.com/track/100168145",
            "bugs": "https://music.bugs.co.kr/track/6405764",
            "melon": "",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        },
        {
          "title": "눈누난나 신나는 크리스마스",
          "lyrics": "라라라 라라 clap~ 라라라 라~\n라라라 라라 라라~\n눈누난나 눈누난나 신나는 눈놀이~\n어른아이 모두모여 신나는 눈싸움~\n오늘은 시작부터 달라, Christmas vibe\n\n커튼을 열었더니 새하얀 겨울 왕국~\n두 볼 스치는 바람마저 오늘은 신난 것 같아\n목도리 돌돌 말고, 장갑을 끼고~\n모두 다함께 나가 눈놀이 시작해\n\n눈누난나 눈누난나 신나는 눈싸움\n라라라라~ 하얀 세상 위에서~\n자 공격이다! (Oh~) 준비됐지? (Oh~)\n우리만의 신나는 Merry Christmas\n\n거리엔 캐럴 소리 트리 불빛은 별처럼 반짝반짝\n손을 잡고 걷는 걸음 걸음 마다~\n눈 밟은 소리 뽀드득 뽀드득\n오늘의 산책은 조금 더 특별해\n양손 가득히 크리스마스 장식 shopping~\n\n눈놀이 누누누 나나나 신나는 크리스마스\n라 라라라라~ (Ah~) Merry Christmas (Ah~)\nOh! my Christmas~ Very! Merry Christmas!\n\n눈송이가 살포시 내려오고\n밤하늘 별도 반짝반짝 빛날때\n두손 꼭 잡고 캐럴 소리 발 맞춰 걸어가면\n마음 속 깊은 곳까지 따뜻해져요\n\n오늘 우리가 만든 이 겨울의 이야기\n언제든 떠올리면 다시 반짝 - Christmas glow!\nOh! my Christmas~ Very! Merry Christmas!",
          "links": {
            "youtubeTopic": "https://youtu.be/IbvxnckOPiA?si=CwVhX_yXuQ9G1rQS",
            "youtubeMusic": "https://music.youtube.com/watch?v=IbvxnckOPiA&si=nuhkPFv2u8-0WUvZ",
            "apple": "https://music.apple.com/kr/song/%EB%88%88%EB%88%84%EB%82%9C%EB%82%98-%EC%8B%A0%EB%82%98%EB%8A%94-%ED%81%AC%EB%A6%AC%EC%8A%A4%EB%A7%88%EC%8A%A4/1867121515",
            "spotify": "https://open.spotify.com/track/7puiR8VdStpvAZc3Ezp1cM?si=18e4937cb07c4eca",
            "flo": "https://www.music-flo.com/detail/track/569692880/details",
            "vibe": "https://vibe.naver.com/track/100168146",
            "bugs": "https://music.bugs.co.kr/track/6405765",
            "melon": "",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        },
        {
          "title": "눈누난나 신나는 크리스마스 (Jazz Mix Ver.)",
          "lyrics": "Instrumental Track",
          "links": {
            "youtubeTopic": "https://youtu.be/UExwBsRhRvk?si=5x9400E1d4w-wOYi",
            "youtubeMusic": "https://music.youtube.com/watch?v=UExwBsRhRvk&si=vTjaca2uDZ5p3H6V",
            "apple": "https://music.apple.com/kr/song/%EB%88%88%EB%88%84%EB%82%9C%EB%82%98-%EC%8B%A0%EB%82%98%EB%8A%94-%ED%81%AC%EB%A6%AC%EC%8A%A4%EB%A7%88%EC%8A%A4-jazz-mix-version/1867121516",
            "spotify": "https://open.spotify.com/track/27ImXp7tjbV8C9Ojq5Kd7i?si=739ef9b159134c92",
            "flo": "https://www.music-flo.com/detail/track/569692881/details",
            "vibe": "https://vibe.naver.com/track/100168147",
            "bugs": "https://music.bugs.co.kr/track/6405766",
            "melon": "",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        }
      ]
    },
    {
      "id": "gil",
      "type": "EP 2집",
      "title": "길",
      "titleEn": "Road",
      "status": "released",
      "statusLabel": "발매 완료",
      "releaseDate": "2026.05.21",
      "genre": "발라드",
      "trackCount": "5곡",
      "cover": "assets/images/albums/gil-cover.jpg",
      "booklet": "assets/images/albums/gil-booklet.jpg",
      "description": "오마이가스레인지는 초등학생 아이와 친구들이 오마이갓을 재미있게 부르는 표현입니다.\n가족들의 이야기를 담아내는 프로젝트 앨범으로 세번째 앨범이 된 이번 앨범은,\n새로운 도전을 이어나가는 아빠와, 길을 걸어가는 모든 이에 대한 응원과 위로를 담은 앨범입니다.",
      "tags": [
        "EP",
        "Released",
        "길",
        "20260521"
      ],
      "albumLinks": {
        "youtubeTopic": "https://www.youtube.com/playlist?list=OLAK5uy_ny1E_1du2s0Lw6XoPPGJ0LHmKI4XHlkbE",
        "youtubeMusic": "https://music.youtube.com/playlist?list=OLAK5uy_m0nENCeI6dDS9Ik8JCQ0HE03g95WM-WdY",
        "apple": "https://music.apple.com/kr/album/road-ep/6768562835",
        "spotify": "https://open.spotify.com/album/0RsWwnf2HvGtpkaurnBz6u?si=hpsXEdQAShSKYLYNdknuHQ",
        "flo": "https://www.music-flo.com/detail/album/455515220/albumtrack",
        "vibe": "https://vibe.naver.com/album/37369863",
        "bugs": "https://music.bugs.co.kr/album/4148129",
        "melon": "https://www.melon.com/album/detail.htm?albumId=13464266",
        "genie": "https://www.genie.co.kr/detail/albumInfo?axnm=87646587"
      },
      "tracks": [
        {
          "title": "새로운 길을 떠나는 너에게",
          "lyrics": "낯선 바람 네 어깨를 스쳐도,\n처음 걷는 길 앞에 발끝이 떨려도,\n한 걸음 내딛는 그 순간부터\n그 길은 너의 길이 될거야\n\n괜찮아, 천천히 가도 돼\n한 걸음, 또 한 걸음, 그거면 돼\n돌아가도 괜찮아, 느려도 괜찮아\n네 속도로, 네 숨결로\n\n걸어가, 멈추지 말고, 한 걸음씩\n언젠가 길 끝에서 웃을수 있게\n수고했어, 수고했어요\n스스로를 안아줄 수 있는 그날까지\n\n조금 돌아가도, 지름길이 험해도\n나아가는 너를 응원해\n어떤 길을 걸어도 멈추진 말아\n멈추지만 않으면, 도착할 수 있으니까\n\n지나온 길 위에서 만난 인연들,\n문득 그리워지는 날이면,\n눈을 감고 지나온 시간들 떠올려봐\n그 이름들 너의 하루 어딘가에 함께 있어\n\n언젠가 삶을 돌아보는 그날\n\"참 잘 걸어왔다\" 말할 수 있도록,\n나를 믿자, 나를 믿고 가자\n세상도, 가족도, 이 노래도 널 응원하니까\n\n걸어가, 걸어가, 두려워 말고\n강물이 흐르는 쪽으로 걸어가,\n새로운 길을 떠나는 너,\n오래 오래, 빛나기를",
          "links": {
            "youtubeTopic": "https://youtu.be/SIhk1oZ04uM?si=n1I5VwOxuHX4BpDE",
            "youtubeMusic": "https://music.youtube.com/watch?v=SIhk1oZ04uM&si=QdLP8Y0pou61osqz",
            "apple": "https://music.apple.com/kr/song/%EC%83%88%EB%A1%9C%EC%9A%B4-%EA%B8%B8%EC%9D%84-%EB%96%A0%EB%82%98%EB%8A%94-%EB%84%88%EC%97%90%EA%B2%8C/6768562837",
            "spotify": "https://open.spotify.com/track/5S3ScCE3cHFO0GTCbVkpNX?si=b77947b8578249a5",
            "flo": "https://www.music-flo.com/detail/track/588354449/details",
            "vibe": "https://vibe.naver.com/track/103768954",
            "bugs": "https://music.bugs.co.kr/track/6468018",
            "melon": "https://www.melon.com/song/detail.htm?songId=602047265",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        },
        {
          "title": "길을 걸어가는 모든 이에게",
          "lyrics": "길을 걸어가,\n걷는 이유를 다 알진 못해도,\n오늘도 하루만큼 걸어가\n\n삶은 길 위에서, 강물처럼 흘러\n붙잡아도 손끝을 흐르고,\n어떤 날은 불꽃처럼 환히 타오르죠\n\n가끔 지쳐서 주저앉고 싶어도,\n다시 일어서 길을 걸어\n\n길을 걸어가는 모든 이에게,\n행복이 머물기를\n말없이 걸어온 마음에,\n따뜻한 위로가 닿기를\n\n그렇게 걷다 보면 누군가를 만나고,\n누군가는 어두운 길을 밝혀주고,\n누군가는 함께 걷고,\n누군가는 머물다 가\n\n우린 길을 걸어요\n서로의 곁을 걸어요\n느린 걸음이어도,\n마음은 맞닿아 있어\n길 위의 모든 사람들에게,\n작은 평안이 머물기를,\n지친 하루 끝에도 따뜻함이 있길\n\n우린 길을 걸어요\n삶이라는 길을 걸어요\n환하게 빛나는 시간도,\n강물처럼 흘러가는 시간도,\n걸어요\n\n그 길 위에 모든이에게,\n행복이 머물기를\n그 길의 어디쯤에,\n따뜻한 위로가 있기를",
          "links": {
            "youtubeTopic": "https://youtu.be/ncCMX-rxRjg?si=S1t-04qGyfebRCaK",
            "youtubeMusic": "https://music.youtube.com/watch?v=ncCMX-rxRjg&si=R1bd2tTXqLVZH5Il",
            "apple": "https://music.apple.com/kr/song/%EA%B8%B8%EC%9D%84-%EA%B1%B8%EC%96%B4%EA%B0%80%EB%8A%94-%EB%AA%A8%EB%93%A0-%EC%9D%B4%EC%97%90%EA%B2%8C/6768562840",
            "spotify": "https://open.spotify.com/track/7pBiVr1twSdGiK0KAgvjHG?si=6d792f6f67cb46b0",
            "flo": "https://www.music-flo.com/detail/track/588354453/details",
            "vibe": "https://vibe.naver.com/track/103768956",
            "bugs": "https://music.bugs.co.kr/track/6468019",
            "melon": "https://www.melon.com/song/detail.htm?songId=602047266",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "https://www.youtube.com/watch?v=1VhShL6ra3o&list=RD1VhShL6ra3o&start_radio=1",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "https://vibe.naver.com/video/418602",
            "bugs": "https://music.bugs.co.kr/mv/639380",
            "melon": "https://www.melon.com/video/detail2.htm?mvId=50289386&dummyText=1779361708762_lv180f&menuId=28010101",
            "genie": "https://www.genie.co.kr/detail/mediaInfo?xvnm=261382"
          }
        },
        {
          "title": "수고했송 (2026)",
          "lyrics": "오늘 하루, 학교를 마치고,\n학원을 마치고,\n혼자서 긴 하루를 헤쳐나갔을 너\n그런 너에게 해주고 싶은 말,\n오늘 하루도 수고했어\n\n아빠 몇 시에 오냐고 묻는 너에게,\n빠르면 아홉시라고 답하는 아빠\n그럼 엄마는 몇시냐고 또 묻는 네게,\n엄마도 아홉시라 답할 수 밖에 없던 엄마\n그럼에도 어제 오늘, 잘 지내준 네게,\n정말 고맙고 미안해\n\n잠자리에 들기 전,\n오늘은 무슨 꿈을 꿀 거냐고 묻는 너에게,\n우리 가족 함께 여행가는 꿈이라고 말하는 아빠\n사실 매일 같이 행복한 여행을 꿈꿔\n캠핑장으로, 바다로, 모험속으로,\n그리고 평범한 하루 속 작은 여행으로\n우리 가족 하루 하루 행복하게 걷자\n\n엄마도 아빠도, 우리 딸도, 오늘 수고했어\n더위에도 눈길에도 매일 하굣길을 지켜주는\n할머니도 오늘 하루 감사해요\n도전 같은 시간 어쩌면 지친 하루였을지도 모를 오늘,\n그 하루를 함께 살아낸 우리 가족,\n정말 수고했어\n\n내일 또 아침 해가 뜨고,\n계절이 지나가고,\n우리의 시간은 조금씩 쌓여가겠지\n\n그 시간 속에서,\n비록 매일같이 쉬운 날만은 아니겠지만,\n같이 가자, 우리 가족 행복한 내일로",
          "links": {
            "youtubeTopic": "https://youtu.be/G5KdNQz1WV8?si=MadB9eL8-5Q7Nid1",
            "youtubeMusic": "https://music.youtube.com/watch?v=G5KdNQz1WV8&si=-OCfDW-eNtXFuk4S",
            "apple": "https://music.apple.com/kr/song/%EC%88%98%EA%B3%A0%ED%96%88%EC%86%A1-2026-remastered-version/6768562844",
            "spotify": "https://open.spotify.com/track/3GsWoW9ESZ85p2rVHnAqlV?si=f2b2f7be3b0f45ec",
            "flo": "https://www.music-flo.com/detail/track/588354455/details",
            "vibe": "https://vibe.naver.com/track/103768958",
            "bugs": "https://music.bugs.co.kr/track/6468020",
            "melon": "https://www.melon.com/song/detail.htm?songId=602047267",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        },
        {
          "title": "새로운 길을 떠나는 너에게 (Remix)",
          "lyrics": "낯선 바람 네 어깨를 스쳐도,\n처음 걷는 길 앞에 발끝이 떨려도,\n한 걸음 내딛는 그 순간부터\n그 길은 너의 길이 될거야\n\n괜찮아, 천천히 가도 돼\n한 걸음, 또 한 걸음, 그거면 돼\n돌아가도 괜찮아, 느려도 괜찮아\n네 속도로, 네 숨결로\n\n걸어가, 멈추지 말고, 한 걸음씩\n언젠가 길 끝에서 웃을수 있게\n수고했어, 수고했어요\n스스로를 안아줄 수 있는 그날까지\n\n조금 돌아가도, 지름길이 험해도\n나아가는 너를 응원해\n어떤 길을 걸어도 멈추진 말아\n멈추지만 않으면, 도착할 수 있으니까\n\n지나온 길 위에서 만난 인연들,\n문득 그리워지는 날이면,\n눈을 감고 지나온 시간들 떠올려봐\n그 이름들 너의 하루 어딘가에 함께 있어\n\n언젠가 삶을 돌아보는 그날\n\"참 잘 걸어왔다\" 말할 수 있도록,\n나를 믿자, 나를 믿고 가자\n세상도, 가족도, 이 노래도 널 응원하니까\n\n걸어가, 걸어가, 두려워 말고\n강물이 흐르는 쪽으로 걸어가,\n새로운 길을 떠나는 너,\n오래 오래, 빛나기를",
          "links": {
            "youtubeTopic": "https://youtu.be/McWz1iBE724?si=BzvOPq53IMkcRZvh",
            "youtubeMusic": "https://music.youtube.com/watch?v=McWz1iBE724&si=w8esEPfnQURcqkcA",
            "apple": "https://music.apple.com/kr/song/%EC%83%88%EB%A1%9C%EC%9A%B4-%EA%B8%B8%EC%9D%84-%EB%96%A0%EB%82%98%EB%8A%94-%EB%84%88%EC%97%90%EA%B2%8C-remix-ver/6768562847",
            "spotify": "https://open.spotify.com/track/4NZqd6VMuaPyCifK0LxAbP?si=82d493416a0f4667",
            "flo": "https://www.music-flo.com/detail/track/588354457/details",
            "vibe": "https://vibe.naver.com/track/103768960",
            "bugs": "https://music.bugs.co.kr/track/6468021",
            "melon": "https://www.melon.com/song/detail.htm?songId=602047268",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        },
        {
          "title": "길을 걸어가는 모든 이에게 (Remix)",
          "lyrics": "길을 걸어가,\n걷는 이유를 다 알진 못해도,\n오늘도 하루만큼 걸어가\n\n삶은 길 위에서, 강물처럼 흘러\n붙잡아도 손끝을 흐르고,\n어떤 날은 불꽃처럼 환히 타오르죠\n\n가끔 지쳐서 주저앉고 싶어도,\n다시 일어서 길을 걸어\n\n길을 걸어가는 모든 이에게,\n행복이 머물기를\n말없이 걸어온 마음에,\n따뜻한 위로가 닿기를\n\n그렇게 걷다 보면 누군가를 만나고,\n누군가는 어두운 길을 밝혀주고,\n누군가는 함께 걷고,\n누군가는 머물다 가\n\n우린 길을 걸어요\n서로의 곁을 걸어요\n느린 걸음이어도,\n마음은 맞닿아 있어\n길 위의 모든 사람들에게,\n작은 평안이 머물기를,\n지친 하루 끝에도 따뜻함이 있길\n\n우린 길을 걸어요\n삶이라는 길을 걸어요\n환하게 빛나는 시간도,\n강물처럼 흘러가는 시간도,\n걸어요\n\n그 길 위에 모든이에게,\n행복이 머물기를\n그 길의 어디쯤에,\n따뜻한 위로가 있기를",
          "links": {
            "youtubeTopic": "https://youtu.be/J0AsYBKn6u4?si=IJ7oWS9FsbIsTb67",
            "youtubeMusic": "https://music.youtube.com/watch?v=J0AsYBKn6u4&si=uIKWwcV2Av3N4u5b",
            "apple": "https://music.apple.com/kr/song/%EA%B8%B8%EC%9D%84-%EA%B1%B8%EC%96%B4%EA%B0%80%EB%8A%94-%EB%AA%A8%EB%93%A0-%EC%9D%B4%EC%97%90%EA%B2%8C-remix-ver/6768562848",
            "spotify": "https://open.spotify.com/track/3CorlbYDB8BaGPjKjVmn0w?si=07588400f7c94f65",
            "flo": "https://www.music-flo.com/detail/track/588354459/details",
            "vibe": "https://vibe.naver.com/track/103768962",
            "bugs": "https://music.bugs.co.kr/track/6468022",
            "melon": "https://www.melon.com/song/detail.htm?songId=602047269",
            "genie": ""
          },
          "videoLinks": {
            "youtubeTopic": "",
            "youtubeMusic": "",
            "apple": "",
            "spotify": "",
            "flo": "",
            "vibe": "",
            "bugs": "",
            "melon": "",
            "genie": ""
          }
        }
      ]
    }
  ]
};
