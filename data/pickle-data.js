/*
  피클 AI 활용 가이드 데이터
  - 새 사례 추가: cases 배열 끝에 { no, cat, title, note, status, author, url } 한 줄을 넣어요.
    cat 값: call, money, booking, shopping, family, mail, docs, benefit, work
    status: 'claim'(게시자 주장) 또는 'check'(실패·미확인 포함)
  - 새 아이디어 추가: ideas 배열에 { no, group, title, ask, tip, url }
    직접 정리한 요청문은 by: '쏭리즈 정리'를 넣고, 긴 요청문은 long: true 를 넣으면 한 줄 전체로 크게 보여요.
  - 그룹별 연결 앱: ideaApps 에 { use, apps: [연결 목록에 있는 앱], login: [로그인 카드로 저장해 쓰는 사이트] }
  - updated 날짜를 바꾸면 페이지 상단 업데이트 날짜가 바뀌어요.
*/
window.PICKLE = {
 "updated": "2026-12-02",
 "researched": "2026-11-16",
 "categories": [
  {
   "id": "call",
   "rank": 1,
   "title": "전화 대신 걸기",
   "sub": "예약·문의·확인 전화",
   "why": "통화 버튼 누르기 싫은 순간이 하루에도 몇 번씩 와요. 영업시간 문의, 단체 예약, 점검 날짜 잡기처럼 짧지만 귀찮은 전화를 맡기기 좋아요. 예약 페이지가 없는 식당이나 병원 접수처처럼 웹으로 안 되는 곳에 피클이 대신 걸어요.",
   "asks": [
    "○○식당에 전화해서 토요일 저녁 7시 4명 예약되는지 물어보고, 되면 잡아 줘",
    "동네 체육센터에 이번 달 정기 휴무일이 언제인지 전화로 확인해 줘",
    "가까운 정비소에 전화해서 이번 주 정기점검 되는 날짜 알아봐 줘"
   ],
   "screen": {
    "img": "start-what-is-pickle-call.webp",
    "alt": "피클이 고객센터에 대신 전화하는 채팅 화면",
    "boxes": [
     {
      "l": 3,
      "t": 35,
      "w": 93,
      "h": 27
     }
    ],
    "cap": "통화가 시작되면 채팅에 통화 카드가 생기고, 통화 내용이 글로 남아요."
   },
   "caution": "영업 전에 걸면 실패할 수 있어요. 같은 곳에 여러 번 걸면 상대가 불편해할 수 있으니 시간과 횟수를 정해 주세요. 하루에 걸 수 있는 전화 횟수도 따로 정해져 있어요."
  },
  {
   "id": "money",
   "rank": 2,
   "title": "구독 해지·요금제·환불",
   "sub": "새는 돈 막기",
   "why": "한 번 해 두면 매달 돈이 아껴지는 일이라 체감이 커요. 요금제 변경, 헬스장 휴회, 안 쓰는 구독 해지, 환불 문의처럼 미루기 쉬운 일을 맡겨요.",
   "asks": [
    "내 핸드폰 요금제 더 저렴한 걸로 바꿔 줄 수 있어? 전화로 해야 한대",
    "헬스장 한 달 휴회 신청 좀 해 줘. 전화해야 된대",
    "매달 나가는 구독 결제 정리해서, 안 쓰는 것부터 해지 목록 보여 줘"
   ],
   "screen": {
    "img": "chat-basic.webp",
    "alt": "헬스장 휴회 신청을 맡긴 피클 기본 채팅 화면",
    "boxes": [
     {
      "l": 26,
      "t": 26,
      "w": 71,
      "h": 8.5
     },
     {
      "l": 2,
      "t": 62.5,
      "w": 91,
      "h": 9.5
     }
    ],
    "cap": "① 하고 싶은 일을 평소 말하듯 보내면 ② 통화가 끝난 뒤 처리 결과를 정리해서 알려 줘요."
   },
   "caution": "해지·환불처럼 되돌리기 어려운 일은 피클이 조건을 카드로 먼저 보여 줘요. 위약금, 적용 날짜를 꼭 읽고 승인하세요."
  },
  {
   "id": "booking",
   "rank": 3,
   "title": "예약·예매·여행",
   "sub": "기차, 숙소, 식당, 항공권",
   "why": "취소표 기다리기, 최저가 비교처럼 시간을 오래 붙잡는 일이에요. 피클은 실제 웹 브라우저로 사람처럼 사이트에서 예약을 진행해요.",
   "asks": [
    "토요일 아침 부산 가는 KTX, 8시 편 2자리 취소 자리 나면 예매해 줘",
    "12월 제주 왕복 제일 싼 날 찾아 줘. 결제 전에 꼭 보여 줘",
    "12월 19일 해운대 1박, 어른 2명. 무료 취소 되는 숙소를 세금 포함 최종 금액이 싼 순으로 3곳 찾아 줘. 예약은 내가 고른 뒤에 해 줘",
    "저장해 둔 곳들로 토요일 하루 동선 짜 줘"
   ],
   "screen": {
    "img": "start-what-is-pickle-booking.webp",
    "alt": "피클이 브라우저로 기차표를 예매하는 채팅 화면",
    "boxes": [
     {
      "l": 4,
      "t": 41,
      "w": 88,
      "h": 37
     }
    ],
    "cap": "예매가 진행되는 동안 브라우저 카드로 지금 화면을 볼 수 있어요."
   },
   "caution": "날짜, 인원, 출발역처럼 조건을 정확히 적을수록 실수가 줄어요. 결제 직전 카드에서 날짜와 금액을 다시 확인하세요."
  },
  {
   "id": "shopping",
   "rank": 4,
   "title": "장보기·주문·가격 비교",
   "sub": "생필품, 준비물, 중고 매물",
   "why": "필요한 것만 골라 주문하고, 쿠폰이나 카드 할인까지 넣은 실제 가격으로 비교해요. 장바구니 담기와 배송 확인도 맡길 수 있어요.",
   "asks": [
    "메일로 온 준비물 목록 보고, 집에 없는 것만 골라서 주문해 줘",
    "멤버십이랑 카드 할인 넣으면 어디가 제일 싸?",
    "품절된 이 운동화 다시 들어오면 알려 줘"
   ],
   "screen": {
    "img": "start-what-is-pickle-order.webp",
    "alt": "피클이 물건을 주문한 채팅 화면",
    "boxes": [
     {
      "l": 4,
      "t": 39,
      "w": 89,
      "h": 38
     }
    ],
    "cap": "주문이 끝나면 쇼핑몰, 품목, 도착 예정일, 총 결제 금액이 카드로 정리돼요."
   },
   "caution": "피클은 내가 동의한 상품과 금액 안에서만 결제해요. 수수료나 배송비가 붙어 금액이 늘면 다시 물어봐요."
  },
  {
   "id": "family",
   "rank": 5,
   "title": "육아·가족·친구 약속",
   "sub": "알림장, 단톡, 일정 맞추기",
   "why": "알림장 속 준비물, 단톡방 PDF 일정, 청첩장 날짜처럼 흩어진 정보를 모아 줘요. 친구도 피클을 쓰면 피클끼리 약속 시간을 맞춰요.",
   "asks": [
    "어린이집 알림장에서 준비물이랑 낼 서류만 뽑아서 아침마다 알려 줘",
    "단톡방에 올라온 PDF 속 일정 캘린더에 넣어 줘",
    "현석이한테 이번 주말 등산 갈 수 있는지, 토요일·일요일 중 언제 되는지 물어봐 줘"
   ],
   "screen": {
    "img": "start-what-is-pickle-friends.webp",
    "alt": "피클끼리 약속을 잡는 대화 화면",
    "boxes": [
     {
      "l": 15,
      "t": 39,
      "w": 69,
      "h": 4
     }
    ],
    "cap": "친구의 피클과 시간을 맞추고, 친구가 승인한 내용이 표시돼요."
   },
   "caution": "피클은 내가 그 사람에게 정한 공개 범위 안에서만 나에 대해 말해요. 가족 정보는 공개 범위를 먼저 정해 두세요."
  },
  {
   "id": "mail",
   "rank": 6,
   "title": "메일·일정·아침 브리핑",
   "sub": "광고 정리, 중요한 메일만",
   "why": "네이버 메일이나 구글 캘린더를 연결하면 피클이 그 정보를 읽고 일을 챙겨요. 기본으로 매일 아침 짧은 브리핑도 보내요.",
   "asks": [
    "매일 아침 내 메일 살펴보고 챙겨야 할 일 알려 줘",
    "광고 메일은 따로, 꼭 볼 메일만 알려 줘",
    "주문 메일에서 운송장 찾아서 배송 어디쯤인지 알려 줘"
   ],
   "screen": {
    "img": "connect-naver-mail.webp",
    "alt": "앱 및 서비스 연결하기에서 연 네이버 메일 화면과 연결 버튼",
    "boxes": [
     {
      "l": 6,
      "t": 91,
      "w": 88,
      "h": 6
     }
    ],
    "cap": "나의 피클 탭의 앱 및 서비스 연결하기에서 네이버 메일을 고르고 연결을 눌러요."
   },
   "caution": "연결한 앱은 언제든 끊을 수 있어요. 메일 전송처럼 밖으로 나가는 일은 보내기 전에 보여 달라고 덧붙이면 안전해요."
  },
  {
   "id": "docs",
   "rank": 7,
   "title": "서류·신청·행정",
   "sub": "서류 발급, 지원금, 대형폐기물",
   "why": "정부 사이트 서류 요청이나 신청서 제출도 맡길 수 있어요. 본인인증처럼 내가 해야 하는 단계에서는 화면을 넘겨받아 직접 하면 돼요.",
   "asks": [
    "구청 대형폐기물 배출 신청 결제 직전까지 준비해 줘. 결제는 내가 할게",
    "주민등록등본 인터넷으로 떼는 순서 알려 줘",
    "내가 받을 수 있는 지원금 찾아서 마감일 순으로 정리해 줘"
   ],
   "screen": {
    "img": "tasks-take-over-browser.webp",
    "alt": "채팅의 브라우저 카드와 브라우저 열기 버튼",
    "boxes": [
     {
      "l": 8,
      "t": 70,
      "w": 82,
      "h": 6
     }
    ],
    "cap": "인증이나 직접 입력이 필요하면 브라우저 열기를 눌러 화면을 직접 조작해요."
   },
   "caution": "본인인증, 공동인증서, 최종 제출은 직접 하는 것이 기본이에요. 제출 뒤에는 접수 번호를 꼭 받아 두세요."
  },
  {
   "id": "benefit",
   "rank": 8,
   "title": "이벤트·체험단·포인트",
   "sub": "응모, 적립금, 리뷰",
   "why": "응모와 포인트 챙기기는 반복이 많아서 맡기기 쉬워요. 다만 당첨이나 적립은 보장되지 않아요. 실제 후기에서도 결과가 엇갈렸어요.",
   "asks": [
    "오늘 받을 수 있는 포인트 이벤트 알려 줘. 참여는 내가 고를게",
    "무신사 체험단 중 내 조건에 맞는 것만 골라서 보여 줘",
    "내가 산 물건 중 리뷰 안 쓴 것 목록 정리해 줘"
   ],
   "screen": {
    "img": "tasks-explore-suggestions.webp",
    "alt": "둘러보기 제안 카드의 자세히 보기 화면",
    "boxes": [
     {
      "l": 24,
      "t": 67,
      "w": 74,
      "h": 12
     }
    ],
    "cap": "둘러보기 탭의 제안 카드에서 이거 해보자!를 누르면 바로 맡길 수 있어요."
   },
   "caution": "리뷰는 내가 실제로 써 본 경험으로 남겨야 해요. 내용은 직접 확인하고 올리세요. 체험단은 확인한 86건 중 당첨 0건이라는 후기도 있었어요."
  },
  {
   "id": "work",
   "rank": 9,
   "title": "블로그·콘텐츠·업무",
   "sub": "초안, 시트 정리, 쇼츠 기획",
   "why": "글 초안, 시트 정리, 시장 조사처럼 시간이 드는 일을 여러 개 동시에 맡겨요. 진행 상황은 한 일 화면에서 한꺼번에 봐요.",
   "asks": [
    "이 주제로 블로그 초안 써 줘. 올리기 전에 나한테 먼저 보여 줘",
    "구글 시트에 정리한 아이디어 장단점이랑 보완점 정리해 줘",
    "이 사진들로 쇼츠 콘티 짜 줘"
   ],
   "screen": {
    "img": "tasks-check-and-cancel.webp",
    "alt": "피클 프로필의 한 일 화면",
    "boxes": [
     {
      "l": 3,
      "t": 41.5,
      "w": 93,
      "h": 21
     }
    ],
    "cap": "피클 모습을 눌러 프로필을 열면 한 일 목록에서 진행 상황을 보고 취소할 수 있어요."
   },
   "caution": "발행이나 전송은 확인 후 내가 누르는 게 안전해요. 오탈자, 사실관계는 꼭 다시 보세요."
  }
 ],
 "steps": [
  {
   "n": 1,
   "title": "기본 채팅에 말하듯 보내요",
   "text": "아래쪽 말풍선 탭의 입력창에 하고 싶은 일을 평소 말투로 적어요. 사진, 파일을 + 버튼으로 함께 보낼 수 있어요.",
   "img": "chat-basic.webp",
   "alt": "피클 앱의 기본 채팅 화면",
   "boxes": [
    {
     "l": 3,
     "t": 81,
     "w": 94,
     "h": 6.5
    }
   ]
  },
  {
   "n": 2,
   "title": "조건 카드를 보고 승인해요",
   "text": "인원, 날짜처럼 꼭 필요한 것만 물어봐요. 결제나 예약 전에는 무엇을 얼마에 할지 카드로 보여 주고, 승인 버튼을 눌러야 진행해요.",
   "img": "start-what-is-pickle-order.webp",
   "alt": "주문 결과 카드",
   "boxes": [
    {
     "l": 4,
     "t": 39,
     "w": 89,
     "h": 38
    }
   ]
  },
  {
   "n": 3,
   "title": "진행 상황을 보고, 필요하면 취소해요",
   "text": "맡긴 일은 채팅에 작업 카드로 보여요. 앱을 닫아도 계속돼요. 피클 프로필의 한 일에서 진행 내역을 열고 취소할 수 있어요.",
   "img": "tasks-check-and-cancel.webp",
   "alt": "피클 프로필의 한 일 화면",
   "boxes": [
    {
     "l": 3,
     "t": 41.5,
     "w": 93,
     "h": 10.5
    }
   ]
  },
  {
   "n": 4,
   "title": "막히면 화면을 넘겨받아요",
   "text": "본인인증처럼 내가 해야 하는 단계는 브라우저 카드의 브라우저 열기를 눌러 직접 처리해요.",
   "img": "tasks-take-over-browser.webp",
   "alt": "채팅의 브라우저 카드와 브라우저 열기 버튼",
   "boxes": [
    {
     "l": 8,
     "t": 70,
     "w": 82,
     "h": 6
    }
   ]
  }
 ],
 "prep": [
  {
   "title": "자주 쓰는 앱 연결하기",
   "text": "나의 피클 탭 → 앱 및 서비스 연결하기에서 네이버 메일, 캘린더, 구글 드라이브 등을 + 로 연결해요.",
   "img": "connect-add-connection.webp",
   "alt": "피클 앱의 앱 및 서비스 연결하기 화면",
   "boxes": [
    {
     "l": 3,
     "t": 31.5,
     "w": 94,
     "h": 7.5
    }
   ]
  },
  {
   "title": "카드는 금고에 저장하기",
   "text": "비밀번호와 카드 번호는 채팅에 쓰지 말고 결제 수단의 카드 추가로 저장해요. 피클(AI)에게는 카드 번호가 전달되지 않아요.",
   "img": "connect-save-card-list.webp",
   "alt": "피클 앱의 결제 수단 화면",
   "boxes": [
    {
     "l": 5,
     "t": 35,
     "w": 24,
     "h": 6
    }
   ]
  }
 ],
 "ideaOrder": [
  "여행 숙박",
  "네이버 예약",
  "네이버 지도·플레이스",
  "네이버 쇼핑",
  "네이버 메일",
  "네이버페이·가계부",
  "네이버 생활 편의",
  "네이버 카페·동네 소식",
  "네이버 부동산",
  "네이버 증권·경제 정보",
  "스마트스토어 판매자"
 ],
 "ideaApps": {
  "여행 숙박": [
   {
    "use": "국내 숙소",
    "apps": [
     "NOL(야놀자)",
     "여기어때",
     "네이버"
    ]
   },
   {
    "use": "해외 숙소",
    "login": [
     "트립닷컴",
     "아고다",
     "부킹닷컴",
     "에어비앤비"
    ]
   },
   {
    "use": "예약 확인 메일",
    "apps": [
     "네이버 메일",
     "지메일",
     "다음·카카오 메일"
    ]
   },
   {
    "use": "일정 넣기",
    "apps": [
     "네이버 캘린더",
     "구글 캘린더",
     "카카오 톡캘린더"
    ]
   },
   {
    "use": "가는 길",
    "apps": [
     "코레일",
     "SRT",
     "쏘카"
    ]
   }
  ],
  "네이버 예약": [
   {
    "use": "예약",
    "apps": [
     "네이버",
     "캐치테이블"
    ]
   },
   {
    "use": "일정 넣기",
    "apps": [
     "네이버 캘린더",
     "구글 캘린더",
     "카카오 톡캘린더"
    ]
   }
  ],
  "네이버 지도·플레이스": [
   {
    "use": "장소·영업 정보",
    "apps": [
     "네이버"
    ]
   },
   {
    "use": "식당 예약·웨이팅",
    "apps": [
     "캐치테이블"
    ]
   },
   {
    "use": "이동",
    "apps": [
     "코레일",
     "SRT",
     "쏘카"
    ]
   }
  ],
  "네이버 쇼핑": [
   {
    "use": "주문·배송",
    "apps": [
     "네이버",
     "쿠팡",
     "컬리",
     "SSG닷컴",
     "11번가",
     "G마켓"
    ]
   },
   {
    "use": "패션·생활",
    "apps": [
     "무신사",
     "오늘의집",
     "다이소몰"
    ]
   },
   {
    "use": "중고·해외직구",
    "apps": [
     "번개장터",
     "아마존"
    ]
   }
  ],
  "네이버 메일": [
   {
    "use": "메일",
    "apps": [
     "네이버 메일",
     "지메일",
     "다음·카카오 메일",
     "마이크로소프트 365"
    ]
   },
   {
    "use": "일정·파일",
    "apps": [
     "네이버 캘린더",
     "구글 캘린더",
     "구글 드라이브"
    ]
   }
  ],
  "네이버페이·가계부": [
   {
    "use": "결제·주문 내역",
    "apps": [
     "네이버",
     "쿠팡"
    ]
   },
   {
    "use": "고지서 메일",
    "apps": [
     "네이버 메일",
     "지메일"
    ]
   },
   {
    "use": "가계부 정리",
    "apps": [
     "구글 드라이브"
    ]
   }
  ],
  "네이버 생활 편의": [
   {
    "use": "뉴스·날씨·검색",
    "apps": [
     "네이버"
    ]
   },
   {
    "use": "서류·민원",
    "apps": [
     "정부24"
    ]
   },
   {
    "use": "일정",
    "apps": [
     "네이버 캘린더",
     "구글 캘린더"
    ]
   }
  ],
  "네이버 카페·동네 소식": [
   {
    "use": "카페 글",
    "apps": [
     "네이버"
    ]
   },
   {
    "use": "중고 매물",
    "apps": [
     "번개장터"
    ]
   }
  ],
  "네이버 부동산": [
   {
    "use": "매물·시세",
    "apps": [
     "네이버"
    ]
   },
   {
    "use": "전입신고·서류",
    "apps": [
     "정부24"
    ]
   },
   {
    "use": "일정 넣기",
    "apps": [
     "네이버 캘린더",
     "구글 캘린더"
    ]
   }
  ],
  "네이버 증권·경제 정보": [
   {
    "use": "종목·뉴스",
    "apps": [
     "네이버"
    ]
   },
   {
    "use": "배당 날짜",
    "apps": [
     "네이버 캘린더",
     "구글 캘린더"
    ]
   }
  ],
  "스마트스토어 판매자": [
   {
    "use": "판매 관리",
    "login": [
     "스마트스토어센터"
    ]
   },
   {
    "use": "문의·안내문",
    "apps": [
     "네이버 메일",
     "구글 드라이브"
    ]
   }
  ]
 },
 "ideaAppsChecked": "2026-12-02",
 "cases": [
  {
   "no": 1,
   "cat": "call",
   "title": "9명 단체 식당 예약",
   "note": "",
   "status": "claim",
   "author": "lily.allthings",
   "url": "https://www.threads.com/@lily.allthings/post/De9I8ZLku3l"
  },
  {
   "no": 2,
   "cat": "call",
   "title": "백숙 3마리 사전 주문",
   "note": "",
   "status": "claim",
   "author": "lily.allthings",
   "url": "https://www.threads.com/@lily.allthings/post/De9I8ZLku3l"
  },
  {
   "no": 3,
   "cat": "call",
   "title": "식당 좌석 배정 및 주차 확인",
   "note": "",
   "status": "claim",
   "author": "lily.allthings",
   "url": "https://www.threads.com/@lily.allthings/post/De9I8ZLku3l"
  },
  {
   "no": 4,
   "cat": "work",
   "title": "브랜드 협찬 메일 발굴과 역제안 발송",
   "note": "",
   "status": "claim",
   "author": "goverse82",
   "url": "https://www.threads.com/@goverse82/post/DfGzWOoEtR5/"
  },
  {
   "no": 5,
   "cat": "mail",
   "title": "쿠팡 로그인 인증 메일 확인",
   "note": "",
   "status": "claim",
   "author": "goverse82",
   "url": "https://www.threads.com/@goverse82/post/DfGzWOoEtR5/"
  },
  {
   "no": 6,
   "cat": "work",
   "title": "웹 화면 캡처와 음성 합성으로 쇼츠 제작",
   "note": "",
   "status": "claim",
   "author": "goverse82",
   "url": "https://www.threads.com/@goverse82/post/DfGzWOoEtR5/"
  },
  {
   "no": 7,
   "cat": "call",
   "title": "체육센터 정기 휴무일 전화 확인",
   "note": "",
   "status": "claim",
   "author": "dut135",
   "url": "https://www.threads.com/@dut135/post/De5dJulDwgQ/"
  },
  {
   "no": 8,
   "cat": "call",
   "title": "여행지 주차장 차박 가능 여부 전화 확인",
   "note": "",
   "status": "claim",
   "author": "dut135",
   "url": "https://www.threads.com/@dut135/post/De5dJulDwgQ/"
  },
  {
   "no": 9,
   "cat": "benefit",
   "title": "리뷰 113건 작성",
   "note": "",
   "status": "claim",
   "author": "designermyo",
   "url": "https://www.threads.com/@designermyo/post/Dfw09K2k2oC/"
  },
  {
   "no": 10,
   "cat": "money",
   "title": "KT 재약정과 부가서비스 해지",
   "note": "",
   "status": "claim",
   "author": "designermyo",
   "url": "https://www.threads.com/@designermyo/post/Dfw09K2k2oC/"
  },
  {
   "no": 11,
   "cat": "work",
   "title": "세무 시트 정리",
   "note": "",
   "status": "claim",
   "author": "designermyo",
   "url": "https://www.threads.com/@designermyo/post/Dfw09K2k2oC/"
  },
  {
   "no": 12,
   "cat": "mail",
   "title": "회의 브리핑",
   "note": "",
   "status": "claim",
   "author": "designermyo",
   "url": "https://www.threads.com/@designermyo/post/Dfw09K2k2oC/"
  },
  {
   "no": 13,
   "cat": "family",
   "title": "카카오톡 대화 내용 확인",
   "note": "",
   "status": "claim",
   "author": "yangyang123001",
   "url": "https://www.threads.com/@yangyang123001/post/Dflpn8yEkfL/"
  },
  {
   "no": 14,
   "cat": "family",
   "title": "단체 대화 요약",
   "note": "",
   "status": "claim",
   "author": "yangyang123001",
   "url": "https://www.threads.com/@yangyang123001/post/Dflpn8yEkfL/"
  },
  {
   "no": 15,
   "cat": "family",
   "title": "대화방 파일 검색",
   "note": "",
   "status": "claim",
   "author": "yangyang123001",
   "url": "https://www.threads.com/@yangyang123001/post/Dflpn8yEkfL/"
  },
  {
   "no": 16,
   "cat": "family",
   "title": "승인형 답장",
   "note": "",
   "status": "claim",
   "author": "yangyang123001",
   "url": "https://www.threads.com/@yangyang123001/post/Dflpn8yEkfL/"
  },
  {
   "no": 17,
   "cat": "docs",
   "title": "공모전 서류 작성",
   "note": "",
   "status": "claim",
   "author": "agentic_ai_choi",
   "url": "https://www.threads.com/@agentic_ai_choi/post/DfWgCMCiX0m/"
  },
  {
   "no": 18,
   "cat": "docs",
   "title": "신청 서류에 서명 삽입",
   "note": "",
   "status": "claim",
   "author": "agentic_ai_choi",
   "url": "https://www.threads.com/@agentic_ai_choi/post/DfWgCMCiX0m/"
  },
  {
   "no": 19,
   "cat": "docs",
   "title": "공모전 제출과 접수 회신 확인",
   "note": "",
   "status": "claim",
   "author": "agentic_ai_choi",
   "url": "https://www.threads.com/@agentic_ai_choi/post/DfWgCMCiX0m/"
  },
  {
   "no": 20,
   "cat": "mail",
   "title": "블로그 이슈 브리핑",
   "note": "",
   "status": "claim",
   "author": "ghil_book_pic",
   "url": "https://www.threads.com/@ghil_book_pic/post/Dff-1ljE8O5/"
  },
  {
   "no": 21,
   "cat": "work",
   "title": "블로그 초안과 이미지 세팅",
   "note": "",
   "status": "claim",
   "author": "ghil_book_pic",
   "url": "https://www.threads.com/@ghil_book_pic/post/Dff-1ljE8O5/"
  },
  {
   "no": 22,
   "cat": "call",
   "title": "토스페이먼츠 고객센터 통화와 절차 확인",
   "note": "본인확인은 사용자가 처리",
   "status": "claim",
   "author": "thedalgun",
   "url": "https://www.threads.com/@thedalgun/post/DfEAqCMIEC1/"
  },
  {
   "no": 23,
   "cat": "docs",
   "title": "세금계산서 발행",
   "note": "",
   "status": "claim",
   "author": "moonson_da",
   "url": "https://www.threads.com/@moonson_da/post/De0OaWwk-ze/"
  },
  {
   "no": 24,
   "cat": "docs",
   "title": "개인 세무처리",
   "note": "",
   "status": "claim",
   "author": "moonson_da",
   "url": "https://www.threads.com/@moonson_da/post/De0OaWwk-ze/"
  },
  {
   "no": 25,
   "cat": "docs",
   "title": "서류 제출",
   "note": "",
   "status": "claim",
   "author": "moonson_da",
   "url": "https://www.threads.com/@moonson_da/post/De0OaWwk-ze/"
  },
  {
   "no": 26,
   "cat": "work",
   "title": "블로그 스킨 변경",
   "note": "",
   "status": "claim",
   "author": "spring_rhea",
   "url": "https://www.threads.com/@spring_rhea/post/DffVX-lnyl4/"
  },
  {
   "no": 27,
   "cat": "work",
   "title": "블로그 카테고리 변경",
   "note": "",
   "status": "claim",
   "author": "spring_rhea",
   "url": "https://www.threads.com/@spring_rhea/post/DffVX-lnyl4/"
  },
  {
   "no": 28,
   "cat": "money",
   "title": "구독 해지",
   "note": "",
   "status": "claim",
   "author": "the_richest____",
   "url": "https://www.threads.com/@the_richest____/post/DftOPmxHYXO/"
  },
  {
   "no": 29,
   "cat": "work",
   "title": "스토어 상품 1,000건 정리",
   "note": "",
   "status": "claim",
   "author": "the_richest____",
   "url": "https://www.threads.com/@the_richest____/post/DftOPmxHYXO/"
  },
  {
   "no": 30,
   "cat": "work",
   "title": "광고 설정",
   "note": "",
   "status": "claim",
   "author": "the_richest____",
   "url": "https://www.threads.com/@the_richest____/post/DftOPmxHYXO/"
  },
  {
   "no": 31,
   "cat": "docs",
   "title": "서류 발급",
   "note": "",
   "status": "claim",
   "author": "the_richest____",
   "url": "https://www.threads.com/@the_richest____/post/DftOPmxHYXO/"
  },
  {
   "no": 32,
   "cat": "call",
   "title": "수리점 연락",
   "note": "",
   "status": "claim",
   "author": "the_richest____",
   "url": "https://www.threads.com/@the_richest____/post/DftOPmxHYXO/"
  },
  {
   "no": 33,
   "cat": "benefit",
   "title": "경품 이벤트 탐색과 응모",
   "note": "",
   "status": "claim",
   "author": "youngjun_ai",
   "url": "https://www.threads.com/@youngjun_ai/post/Dfg3XlYDypb/"
  },
  {
   "no": 34,
   "cat": "benefit",
   "title": "이벤트 결과 매일 보고",
   "note": "당첨 성과는 대기",
   "status": "check",
   "author": "youngjun_ai",
   "url": "https://www.threads.com/@youngjun_ai/post/Dfg3XlYDypb/"
  },
  {
   "no": 35,
   "cat": "money",
   "title": "넷플릭스 해지와 7천원 환불",
   "note": "",
   "status": "claim",
   "author": "huistyle_xo",
   "url": "https://www.threads.com/@huistyle_xo/post/DfoCsBCk3DR/"
  },
  {
   "no": 36,
   "cat": "docs",
   "title": "지원금 34건 탐색",
   "note": "",
   "status": "claim",
   "author": "huistyle_xo",
   "url": "https://www.threads.com/@huistyle_xo/post/DfoCsBCk3DR/"
  },
  {
   "no": 37,
   "cat": "benefit",
   "title": "포인트 적립",
   "note": "",
   "status": "claim",
   "author": "huistyle_xo",
   "url": "https://www.threads.com/@huistyle_xo/post/DfoCsBCk3DR/"
  },
  {
   "no": 38,
   "cat": "shopping",
   "title": "선착순 쿠폰 확보",
   "note": "",
   "status": "claim",
   "author": "love_202506",
   "url": "https://www.threads.com/@love_202506/post/DfoT08jE-Ld/"
  },
  {
   "no": 39,
   "cat": "shopping",
   "title": "장보기 옵션과 쿠폰 결합 가격 비교",
   "note": "",
   "status": "claim",
   "author": "love_202506",
   "url": "https://www.threads.com/@love_202506/post/DfoT08jE-Ld/"
  },
  {
   "no": 40,
   "cat": "benefit",
   "title": "리뷰 작성",
   "note": "",
   "status": "claim",
   "author": "love_202506",
   "url": "https://www.threads.com/@love_202506/post/DfoT08jE-Ld/"
  },
  {
   "no": 41,
   "cat": "call",
   "title": "담당자에게 계약서 접수 여부 전화 확인",
   "note": "부재로 재통화 시간 확보, 최종 확인 여부 불명",
   "status": "check",
   "author": "hayan_sool",
   "url": "https://www.threads.com/@hayan_sool/post/Dfim51Hkyx_/"
  },
  {
   "no": 42,
   "cat": "money",
   "title": "레고코리아에 무상교체 문의·접수",
   "note": "",
   "status": "claim",
   "author": "jjing.life",
   "url": "https://www.threads.com/@jjing.life/post/DfjBZqDAQ2o/"
  },
  {
   "no": 43,
   "cat": "benefit",
   "title": "리뷰 작성",
   "note": "",
   "status": "claim",
   "author": "jjing.life",
   "url": "https://www.threads.com/@jjing.life/post/DfjBZqDAQ2o/"
  },
  {
   "no": 44,
   "cat": "benefit",
   "title": "체험단 신청",
   "note": "",
   "status": "claim",
   "author": "jjing.life",
   "url": "https://www.threads.com/@jjing.life/post/DfjBZqDAQ2o/"
  },
  {
   "no": 45,
   "cat": "work",
   "title": "부동산 자료 조사",
   "note": "",
   "status": "claim",
   "author": "jjing.life",
   "url": "https://www.threads.com/@jjing.life/post/DfjBZqDAQ2o/"
  },
  {
   "no": 46,
   "cat": "work",
   "title": "블로그 초안 작성",
   "note": "",
   "status": "claim",
   "author": "jjing.life",
   "url": "https://www.threads.com/@jjing.life/post/DfjBZqDAQ2o/"
  },
  {
   "no": 47,
   "cat": "benefit",
   "title": "쿠팡 후기 작성 등 반복 작업",
   "note": "",
   "status": "claim",
   "author": "nyangrulog",
   "url": "https://www.threads.com/@nyangrulog/post/DfVum2PD44h/"
  },
  {
   "no": 48,
   "cat": "money",
   "title": "실손보험 관련 업무",
   "note": "",
   "status": "claim",
   "author": "dr.glow_u",
   "url": "https://www.threads.com/@dr.glow_u/post/DfoiJDMk69O/"
  },
  {
   "no": 49,
   "cat": "money",
   "title": "환급금 처리",
   "note": "",
   "status": "claim",
   "author": "dr.glow_u",
   "url": "https://www.threads.com/@dr.glow_u/post/DfoiJDMk69O/"
  },
  {
   "no": 50,
   "cat": "money",
   "title": "현금영수증 처리",
   "note": "",
   "status": "claim",
   "author": "dr.glow_u",
   "url": "https://www.threads.com/@dr.glow_u/post/DfoiJDMk69O/"
  },
  {
   "no": 51,
   "cat": "docs",
   "title": "서류 발급",
   "note": "",
   "status": "claim",
   "author": "dr.glow_u",
   "url": "https://www.threads.com/@dr.glow_u/post/DfoiJDMk69O/"
  },
  {
   "no": 52,
   "cat": "family",
   "title": "가족 드라이브에 사진 업로드",
   "note": "",
   "status": "claim",
   "author": "dr.glow_u",
   "url": "https://www.threads.com/@dr.glow_u/post/DfoiJDMk69O/"
  },
  {
   "no": 53,
   "cat": "call",
   "title": "기한 지난 모바일 상품권 환불 문의 예약",
   "note": "최종 처리 여부 미확인",
   "status": "check",
   "author": "minimalist_eunice",
   "url": "https://www.threads.com/@minimalist_eunice/post/DfpCcqdkvmD/"
  },
  {
   "no": 54,
   "cat": "benefit",
   "title": "네이버 쇼핑 밀린 리뷰 21건 등록",
   "note": "",
   "status": "claim",
   "author": "sweetp_nut",
   "url": "https://www.threads.com/@sweetp_nut/post/Dfrq44XncpB"
  },
  {
   "no": 55,
   "cat": "benefit",
   "title": "쿠팡 리뷰 48건 등록",
   "note": "",
   "status": "claim",
   "author": "sweetp_nut",
   "url": "https://www.threads.com/@sweetp_nut/post/Dfrq44XncpB"
  },
  {
   "no": 56,
   "cat": "benefit",
   "title": "사진이 포함된 네이버 쇼핑 리뷰 등록",
   "note": "",
   "status": "claim",
   "author": "sweetp_nut",
   "url": "https://www.threads.com/@sweetp_nut/post/Dfrq44XncpB"
  },
  {
   "no": 57,
   "cat": "shopping",
   "title": "네이버 쇼핑 장바구니 구매와 잘못 주문한 상품 취소",
   "note": "",
   "status": "claim",
   "author": "sweetp_nut",
   "url": "https://www.threads.com/@sweetp_nut/post/Dfrq44XncpB"
  },
  {
   "no": 58,
   "cat": "shopping",
   "title": "네이버 주문 상품 배송 상태 확인",
   "note": "",
   "status": "claim",
   "author": "well_done_all",
   "url": "https://www.threads.com/@well_done_all/post/De_FuiCk20E"
  },
  {
   "no": 59,
   "cat": "benefit",
   "title": "쇼핑몰 리뷰 작성",
   "note": "",
   "status": "claim",
   "author": "well_done_all",
   "url": "https://www.threads.com/@well_done_all/post/De_FuiCk20E"
  },
  {
   "no": 60,
   "cat": "call",
   "title": "차량 정기점검 전화 예약과 가능한 날짜 조율",
   "note": "",
   "status": "claim",
   "author": "insightlog_",
   "url": "https://www.threads.com/@insightlog_/post/DetboI3Eq1r"
  },
  {
   "no": 61,
   "cat": "call",
   "title": "웨딩홀 프로모션 전화 문의",
   "note": "상대가 반복 전화를 받았다고 보고하고 번호를 차단함",
   "status": "check",
   "author": "mysnivy",
   "url": "https://www.threads.com/@mysnivy/post/Dfl0ZOlmDcv"
  },
  {
   "no": 62,
   "cat": "benefit",
   "title": "카카오톡과 무신사 체험단 신청",
   "note": "각각 1건 당첨 주장",
   "status": "claim",
   "author": "upgle.me",
   "url": "https://www.threads.com/@upgle.me/post/DfZC-ObmKO0/"
  },
  {
   "no": 63,
   "cat": "benefit",
   "title": "무신사와 카카오 체험단 신청",
   "note": "확인한 종료 86건 중 당첨 0건",
   "status": "check",
   "author": "gguwha_",
   "url": "https://www.threads.com/@gguwha_/post/Dfmga20k2CW"
  },
  {
   "no": 64,
   "cat": "family",
   "title": "육아 알림장에서 준비물·서류 추출해 아침 브리핑",
   "note": "",
   "status": "claim",
   "author": "foliorbit_studio",
   "url": "https://www.threads.com/@foliorbit_studio/post/Dfds7y2IL8r"
  },
  {
   "no": 65,
   "cat": "money",
   "title": "카드 실적 우선순위 관리와 결제 카드 안내",
   "note": "",
   "status": "claim",
   "author": "foliorbit_studio",
   "url": "https://www.threads.com/@foliorbit_studio/post/Dfds7y2IL8r"
  },
  {
   "no": 66,
   "cat": "booking",
   "title": "교통·전기차 충전·맛집을 반영한 외출 동선",
   "note": "",
   "status": "claim",
   "author": "foliorbit_studio",
   "url": "https://www.threads.com/@foliorbit_studio/post/Dfds7y2IL8r"
  },
  {
   "no": 67,
   "cat": "family",
   "title": "부부 장보기·육아 준비물 시트 공유",
   "note": "",
   "status": "claim",
   "author": "foliorbit_studio",
   "url": "https://www.threads.com/@foliorbit_studio/post/Dfds7y2IL8r"
  },
  {
   "no": 68,
   "cat": "booking",
   "title": "가족 여행 항공 마일리지와 현금 결제 조합 비교",
   "note": "",
   "status": "claim",
   "author": "foliorbit_studio",
   "url": "https://www.threads.com/@foliorbit_studio/post/Dfds7y2IL8r"
  },
  {
   "no": 69,
   "cat": "family",
   "title": "청첩장 URL에서 일정과 출발 타임라인 생성",
   "note": "",
   "status": "claim",
   "author": "foliorbit_studio",
   "url": "https://www.threads.com/@foliorbit_studio/post/Dfds7y2IL8r"
  },
  {
   "no": 70,
   "cat": "money",
   "title": "통신 요금제와 선택약정 할인 확인",
   "note": "",
   "status": "claim",
   "author": "foliorbit_studio",
   "url": "https://www.threads.com/@foliorbit_studio/post/Dfds7y2IL8r"
  },
  {
   "no": 71,
   "cat": "shopping",
   "title": "당근 매물의 사진·위치·가격 비교",
   "note": "",
   "status": "claim",
   "author": "foliorbit_studio",
   "url": "https://www.threads.com/@foliorbit_studio/post/Dfds7y2IL8r"
  },
  {
   "no": 72,
   "cat": "benefit",
   "title": "쿠팡 포토리뷰 작성",
   "note": "",
   "status": "claim",
   "author": "foliorbit_studio",
   "url": "https://www.threads.com/@foliorbit_studio/post/Dfds7y2IL8r"
  },
  {
   "no": 73,
   "cat": "benefit",
   "title": "로또·연금복권 발권과 당첨번호 대조",
   "note": "",
   "status": "claim",
   "author": "foliorbit_studio",
   "url": "https://www.threads.com/@foliorbit_studio/post/Dfds7y2IL8r"
  },
  {
   "no": 74,
   "cat": "mail",
   "title": "광고·뉴스레터 수신거부와 메일 정리",
   "note": "",
   "status": "claim",
   "author": "foliorbit_studio",
   "url": "https://www.threads.com/@foliorbit_studio/post/Dfds7y2IL8r"
  },
  {
   "no": 75,
   "cat": "benefit",
   "title": "네이버 리뷰 작성과 적립금 수령",
   "note": "",
   "status": "claim",
   "author": "goodtogo_3",
   "url": "https://www.threads.com/@goodtogo_3/post/DfdaRnWkyhl"
  },
  {
   "no": 76,
   "cat": "benefit",
   "title": "쿠팡 미작성 리뷰 자동 등록",
   "note": "리뷰 점수 상승 주장",
   "status": "claim",
   "author": "toscakarajan",
   "url": "https://www.threads.com/@toscakarajan/post/DfXIYWHkzLn"
  },
  {
   "no": 77,
   "cat": "benefit",
   "title": "네이버 리뷰 포인트 적립",
   "note": "",
   "status": "claim",
   "author": "myblingboss",
   "url": "https://www.threads.com/@myblingboss/post/DfoU1GRoFxB"
  },
  {
   "no": 78,
   "cat": "benefit",
   "title": "무신사 체험단 신청 및 당첨",
   "note": "쿠팡 체험단은 미선정",
   "status": "check",
   "author": "stockvest_02",
   "url": "https://www.threads.com/@stockvest_02/post/DfBCPYiEpxb"
  },
  {
   "no": 79,
   "cat": "work",
   "title": "블로그 글 오탈자 수정",
   "note": "",
   "status": "claim",
   "author": "daily__sedek",
   "url": "https://www.threads.com/@daily__sedek/post/DfjVGwcE2fK"
  },
  {
   "no": 80,
   "cat": "work",
   "title": "구글시트 아이디어의 장단점과 보완점 정리",
   "note": "",
   "status": "claim",
   "author": "_walkingfox_",
   "url": "https://www.threads.com/@_walkingfox_/post/DfdXLGADzbF"
  },
  {
   "no": 81,
   "cat": "work",
   "title": "시장조사와 자료 정리",
   "note": "",
   "status": "claim",
   "author": "ai_dopro",
   "url": "https://www.threads.com/@ai_dopro/post/Dfb3YD4lIqO"
  },
  {
   "no": 82,
   "cat": "work",
   "title": "이미지 분석 결과와 상세 보고서를 시트에 채우기",
   "note": "",
   "status": "claim",
   "author": "ai_dopro",
   "url": "https://www.threads.com/@ai_dopro/post/Dfb3YD4lIqO"
  },
  {
   "no": 83,
   "cat": "mail",
   "title": "일정 관리와 메일 정리",
   "note": "",
   "status": "claim",
   "author": "aimkt.insight",
   "url": "https://www.threads.com/@aimkt.insight/post/DfBEeg0E79Y"
  },
  {
   "no": 84,
   "cat": "shopping",
   "title": "자료 조사와 가격 비교",
   "note": "",
   "status": "claim",
   "author": "aimkt.insight",
   "url": "https://www.threads.com/@aimkt.insight/post/DfBEeg0E79Y"
  },
  {
   "no": 85,
   "cat": "work",
   "title": "사진으로 쇼츠 제작 및 업로드 예약",
   "note": "",
   "status": "claim",
   "author": "aimkt.insight",
   "url": "https://www.threads.com/@aimkt.insight/post/DfBEeg0E79Y"
  },
  {
   "no": 86,
   "cat": "work",
   "title": "책 리뷰 작성",
   "note": "",
   "status": "claim",
   "author": "deepmountain_bluesky",
   "url": "https://www.threads.com/@deepmountain_bluesky/post/DfeaJPVo_vO"
  },
  {
   "no": 87,
   "cat": "mail",
   "title": "메일과 일정 정리",
   "note": "",
   "status": "claim",
   "author": "deepmountain_bluesky",
   "url": "https://www.threads.com/@deepmountain_bluesky/post/DfeaJPVo_vO"
  },
  {
   "no": 88,
   "cat": "work",
   "title": "구매·별점·리뷰 등록·예약 테스트",
   "note": "",
   "status": "claim",
   "author": "deepmountain_bluesky",
   "url": "https://www.threads.com/@deepmountain_bluesky/post/DfeaJPVo_vO"
  },
  {
   "no": 89,
   "cat": "work",
   "title": "드라이브 사진으로 본인 말투의 블로그 초안 작성과 네이버 비공개 발행",
   "note": "",
   "status": "claim",
   "author": "shua_pluto",
   "url": "https://www.threads.com/@shua_pluto/post/DfguNIdH9iq"
  },
  {
   "no": 90,
   "cat": "work",
   "title": "쇼츠 영상 콘티 기획",
   "note": "",
   "status": "claim",
   "author": "bestoj",
   "url": "https://www.threads.com/@bestoj/post/DfGSqgsGbiy"
  },
  {
   "no": 91,
   "cat": "benefit",
   "title": "미작성 쇼핑 리뷰와 배송 추적",
   "note": "",
   "status": "claim",
   "author": "bestoj",
   "url": "https://www.threads.com/@bestoj/post/DfGSqgsGbiy"
  },
  {
   "no": 92,
   "cat": "benefit",
   "title": "체험단 검색·신청",
   "note": "",
   "status": "claim",
   "author": "ye_tokki",
   "url": "https://www.threads.com/@ye_tokki/post/DfmSoPGmclZ/"
  },
  {
   "no": 93,
   "cat": "work",
   "title": "블로그 포스팅",
   "note": "",
   "status": "claim",
   "author": "ye_tokki",
   "url": "https://www.threads.com/@ye_tokki/post/DfmSoPGmclZ/"
  },
  {
   "no": 94,
   "cat": "work",
   "title": "SNS 콘텐츠 제작",
   "note": "",
   "status": "claim",
   "author": "ye_tokki",
   "url": "https://www.threads.com/@ye_tokki/post/DfmSoPGmclZ/"
  },
  {
   "no": 95,
   "cat": "family",
   "title": "단톡방 PDF 속 일정을 캘린더에 등록",
   "note": "",
   "status": "claim",
   "author": "ourfacade",
   "url": "https://www.threads.com/@ourfacade/post/DfYkSXtgTuN"
  },
  {
   "no": 96,
   "cat": "docs",
   "title": "구청 대형폐기물 신청과 결제창 준비",
   "note": "",
   "status": "claim",
   "author": "ourfacade",
   "url": "https://www.threads.com/@ourfacade/post/DfYkSXtgTuN"
  },
  {
   "no": 97,
   "cat": "mail",
   "title": "광고 메일 정리와 영수증 메일 분류",
   "note": "",
   "status": "claim",
   "author": "5.26mg",
   "url": "https://www.threads.com/@5.26mg/post/DfLmYdNH2JB"
  },
  {
   "no": 98,
   "cat": "call",
   "title": "치과의사 친구에게 예약전화 테스트와 지도 전달",
   "note": "",
   "status": "claim",
   "author": "chancenote",
   "url": "https://www.threads.com/@chancenote/post/De8iaTzn0gG"
  },
  {
   "no": 99,
   "cat": "call",
   "title": "병원 간호사에게 전화 예약과 통화 전사 제공",
   "note": "",
   "status": "claim",
   "author": "jazzotheque",
   "url": "https://www.threads.com/@jazzotheque/post/Ded5iQck8MT"
  },
  {
   "no": 100,
   "cat": "booking",
   "title": "일본 여행 중 전화 예약 대행",
   "note": "",
   "status": "claim",
   "author": "yengmoo_mom",
   "url": "https://www.threads.com/@yengmoo_mom/post/DfToWXikxQT"
  },
  {
   "no": 101,
   "cat": "booking",
   "title": "해외여행 항공권·숙소 최저가 탐색과 예약",
   "note": "",
   "status": "claim",
   "author": "honeypicklabss",
   "url": "https://www.threads.com/@honeypicklabss/post/DflTiOxk0KR"
  },
  {
   "no": 102,
   "cat": "booking",
   "title": "KTX 예매 완료 후 열차·도착시간 전화 고지",
   "note": "",
   "status": "claim",
   "author": "chulsu8782",
   "url": "https://www.threads.com/@chulsu8782/post/DfTXLzVk4D2"
  },
  {
   "no": 103,
   "cat": "booking",
   "title": "매진 KTX 좌석 감시 후 결제·예약",
   "note": "",
   "status": "claim",
   "author": "k_gw0704",
   "url": "https://www.threads.com/@k_gw0704/post/DfEfsWFkcM-"
  },
  {
   "no": 104,
   "cat": "booking",
   "title": "도쿄 식당 1인 예약 문제 해결",
   "note": "",
   "status": "claim",
   "author": "noisoap822",
   "url": "https://www.threads.com/@noisoap822/post/DfieaRiH7xI"
  },
  {
   "no": 105,
   "cat": "call",
   "title": "서브번호로 전화 발신 테스트와 녹취·채팅 보고",
   "note": "",
   "status": "claim",
   "author": "hyundo32",
   "url": "https://www.threads.com/@hyundo32/post/Dek7HmrEfOu"
  },
  {
   "no": 106,
   "cat": "call",
   "title": "드라이클리닝 예약 전화",
   "note": "영업 전 통화 실패 후 재통화 설정, 예약 완료 미확인",
   "status": "check",
   "author": "bizmomentum_ai",
   "url": "https://www.threads.com/@bizmomentum_ai/post/DflQK29AajC"
  }
 ],
 "ideas": [
  {
   "no": 1,
   "group": "네이버 예약",
   "title": "미용실 빈 시간",
   "ask": "그 디자이너 선생님, 토요일 빈 시간 찾아 줘",
   "tip": "되는 시간만 골라 받기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 2,
   "group": "네이버 예약",
   "title": "예약 열리는 시각",
   "ask": "예약 열리는 식당, 열리기 10분 전에 알려 줘",
   "tip": "시각을 놓치지 않기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 3,
   "group": "네이버 예약",
   "title": "캠핑장 취소 자리",
   "ask": "주말 글램핑장 취소 자리 나오면 알려 줘",
   "tip": "알림 받고 결제는 직접",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 4,
   "group": "네이버 예약",
   "title": "병원 예약·대기",
   "ask": "동네 치과 내일 오전 예약 되는지 봐 줘",
   "tip": "대기 현황 보이면 같이",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 5,
   "group": "네이버 예약",
   "title": "팝업 사전 예약",
   "ask": "팝업스토어 사전 예약 열리는 날 정리해 줘",
   "tip": "날짜만 한눈에",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 6,
   "group": "네이버 예약",
   "title": "골프장 남은 시간",
   "ask": "토요일 오전 근처 골프장 남은 시간 찾아 줘",
   "tip": "금방 차는 자리 한 번에",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 7,
   "group": "네이버 예약",
   "title": "원데이 클래스",
   "ask": "도예 클래스 중 내 일정 비는 날 되는 곳",
   "tip": "일정 맞추기 줄이기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 8,
   "group": "네이버 예약",
   "title": "차 정비 예약",
   "ask": "가까운 정비소 이번 주 예약 되는 시간",
   "tip": "전화 안 돌려도 돼요",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 9,
   "group": "네이버 예약",
   "title": "반려견 미용 메모",
   "ask": "예약하면서 '귀가 예민해요' 메모 남겨 줘",
   "tip": "부탁을 미리 전하기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 10,
   "group": "네이버 예약",
   "title": "급한 회의실",
   "ask": "오늘 3시 4명 쓸 스터디룸 찾아 줘",
   "tip": "남은 곳만 추리기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 11,
   "group": "네이버 쇼핑",
   "title": "넾다세일 쿠폰",
   "ask": "선착순 쿠폰 열리는 시각 알려 줘",
   "tip": "시각·할인 폭은 그때 공지로",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 12,
   "group": "네이버 쇼핑",
   "title": "진짜 가격 비교",
   "ask": "멤버십·카드 할인 넣으면 어디가 제일 싸?",
   "tip": "실제로 내는 돈으로 비교",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 13,
   "group": "네이버 쇼핑",
   "title": "생필품 담아 두기",
   "ask": "생수·휴지 떨어질 때쯤 장바구니에 담아 줘",
   "tip": "급히 비싸게 사는 일 막기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 14,
   "group": "네이버 쇼핑",
   "title": "쇼핑라이브 알림",
   "ask": "자주 사는 브랜드 라이브 하면 알려 줘",
   "tip": "라이브 할인 놓치지 않기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 15,
   "group": "네이버 쇼핑",
   "title": "낮은 별점 후기",
   "ask": "별점 낮은 후기만 모아서 정리해 줘",
   "tip": "불만부터 보고 사기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 16,
   "group": "네이버 쇼핑",
   "title": "재입고 알림",
   "ask": "품절된 이 운동화 다시 들어오면 알려 줘",
   "tip": "새로고침 안 해도 돼요",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 17,
   "group": "네이버 쇼핑",
   "title": "해외직구 세금",
   "ask": "이 물건 세금 붙는지 미리 계산해 줘",
   "tip": "통관 번호는 직접 입력",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 18,
   "group": "네이버 쇼핑",
   "title": "광고 후기 빼기",
   "ask": "체험단·협찬 후기 빼고 평 알려 줘",
   "tip": "내 돈 주고 산 사람 말만",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 19,
   "group": "네이버 쇼핑",
   "title": "산지 택배 발송",
   "ask": "제주 귤 오늘 주문하면 오늘 보내 줘?",
   "tip": "가게별 마감 한 번에",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 20,
   "group": "네이버 쇼핑",
   "title": "정기배송 값",
   "ask": "정기배송 커피 값 올랐는지 비교해 줘",
   "tip": "조용히 오른 값 잡기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 21,
   "group": "네이버 지도·플레이스",
   "title": "공휴일 영업",
   "ask": "내일 공휴일인데 이 식당 문 열어?",
   "tip": "브레이크 타임까지",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 22,
   "group": "네이버 지도·플레이스",
   "title": "주차 입구",
   "ask": "이 건물 주차 입구랑 무료 시간 찾아 줘",
   "tip": "빙빙 도는 일 줄이기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 23,
   "group": "네이버 지도·플레이스",
   "title": "막차 시각",
   "ask": "여기서 집 가는 지하철 막차 몇 시야?",
   "tip": "시계 안 봐도 돼요",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 24,
   "group": "네이버 지도·플레이스",
   "title": "출발 시각 알림",
   "ask": "7시 강남 약속, 출발할 때 알려 줘",
   "tip": "길 막힘까지 생각해서",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 25,
   "group": "네이버 지도·플레이스",
   "title": "조건 맞는 카페",
   "ask": "콘센트 많고 조용한 카페 찾아 줘",
   "tip": "리뷰 다 안 읽어도 돼요",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 26,
   "group": "네이버 지도·플레이스",
   "title": "단골집 기록",
   "ask": "MY플레이스에서 그 국밥집 찾아 줘",
   "tip": "뭐 먹었는지까지",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 27,
   "group": "네이버 지도·플레이스",
   "title": "리뷰 키워드",
   "ask": "방문자 리뷰 맛·친절·재방문 정리해 줘",
   "tip": "분위기 한눈에",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 28,
   "group": "네이버 지도·플레이스",
   "title": "반려동물·아이",
   "ask": "강아지 되고 아기 의자 있는 식당",
   "tip": "가기 전 가게에 한 번 더",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 29,
   "group": "네이버 지도·플레이스",
   "title": "걷기 편한 길",
   "ask": "계단 적은 길로 가는 길 찾아 줘",
   "tip": "유모차·캐리어 끌 때",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 30,
   "group": "네이버 지도·플레이스",
   "title": "하루 동선",
   "ask": "저장해 둔 곳들로 토요일 동선 짜 줘",
   "tip": "저장만 한 곳을 코스로",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 31,
   "group": "네이버 카페·동네 소식",
   "title": "동네 급한 소식",
   "ask": "동네 카페에 정전·단수 글 올라오면 알려 줘",
   "tip": "동네 일은 카페가 빨라요",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 32,
   "group": "네이버 카페·동네 소식",
   "title": "중고 매물·시세",
   "ask": "아이패드 미니 매물 올라오면 알려 줘",
   "tip": "요즘 시세까지",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 33,
   "group": "네이버 카페·동네 소식",
   "title": "사기 조회 안내",
   "ask": "계좌 사기 신고 조회하는 공식 사이트 알려 줘",
   "tip": "조회는 직접",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 34,
   "group": "네이버 카페·동네 소식",
   "title": "채용 게시판",
   "ask": "직무 카페 채용 게시판 새 글 알려 줘",
   "tip": "들락날락 안 해도 돼요",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 35,
   "group": "네이버 카페·동네 소식",
   "title": "합격 후기 정리",
   "ask": "컴활 1급 합격 후기로 공부 순서 정리해 줘",
   "tip": "공통점만 뽑기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 36,
   "group": "네이버 카페·동네 소식",
   "title": "아파트 공지",
   "ask": "입주민 카페 공지에서 점검 날짜만 뽑아 줘",
   "tip": "필요한 날짜만",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 37,
   "group": "네이버 카페·동네 소식",
   "title": "동네 행사",
   "ask": "이번 달 우리 구 플리마켓·축제 모아 줘",
   "tip": "주말 계획에 바로",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 38,
   "group": "네이버 카페·동네 소식",
   "title": "산·캠핑장 통제",
   "ask": "가려는 산 통제 구간 있는지 봐 줘",
   "tip": "출발 전에 확인",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 39,
   "group": "네이버 카페·동네 소식",
   "title": "내 차 리콜",
   "ask": "내 차종 리콜·무상 수리 소식 정리해 줘",
   "tip": "무상 수리 챙기기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 40,
   "group": "네이버 카페·동네 소식",
   "title": "카페 등급 조건",
   "ask": "다음 등급까지 출석·댓글 얼마 남았어?",
   "tip": "등급 게시판 열기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 41,
   "group": "네이버 생활 편의",
   "title": "관심 뉴스",
   "ask": "AI·스타트업 뉴스 아침마다 다섯 줄로",
   "tip": "헤드라인 대신 핵심",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 42,
   "group": "네이버 생활 편의",
   "title": "비·미세먼지",
   "ask": "오후에 비 오는지, 미세먼지 나쁘면 알려 줘",
   "tip": "우산·마스크 미리",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 43,
   "group": "네이버 생활 편의",
   "title": "웹툰 업데이트",
   "ask": "보는 웹툰 요일 정리, 쿠키 이벤트 알려 줘",
   "tip": "이벤트 놓치지 않기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 44,
   "group": "네이버 생활 편의",
   "title": "항공권 최저가",
   "ask": "12월 제주 왕복 제일 싼 날 찾아 줘",
   "tip": "결제는 직접",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 45,
   "group": "네이버 생활 편의",
   "title": "호텔 조식 포함",
   "ask": "부산 호텔 조식 포함 가격 비교해 줘",
   "tip": "더 내는 일 막기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 46,
   "group": "네이버 생활 편의",
   "title": "맞춤법",
   "ask": "이 안내문 맞춤법이랑 띄어쓰기 봐 줘",
   "tip": "보내기 전 오타 거르기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 47,
   "group": "네이버 생활 편의",
   "title": "건강검진",
   "ask": "올해 검진 대상인지, 가까운 병원 찾아 줘",
   "tip": "국민비서 알림을 네이버로",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 48,
   "group": "네이버 생활 편의",
   "title": "캘린더 겹침",
   "ask": "네이버·구글 캘린더 겹치는 약속 알려 줘",
   "tip": "약속 겹침 막기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 49,
   "group": "네이버 생활 편의",
   "title": "일할 때 음악",
   "ask": "가사 없는 음악 바이브에서 골라 줘",
   "tip": "고르는 시간 아끼기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 50,
   "group": "네이버 생활 편의",
   "title": "등본 떼는 순서",
   "ask": "주민등록등본 인터넷으로 떼는 순서",
   "tip": "인증·발급은 직접",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 51,
   "group": "네이버 메일",
   "title": "내게 쓴 메일함",
   "ask": "자주 쓰는 안내 문구 모아 두고 꺼내 줘",
   "tip": "한 군데서 바로 찾기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 52,
   "group": "네이버 메일",
   "title": "납부 메일 챙기기",
   "ask": "세금계산서·납부 메일 오면 캘린더에 넣어 줘",
   "tip": "날짜 놓치지 않기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 53,
   "group": "네이버 메일",
   "title": "중요 메일 세 줄",
   "ask": "거래처 메일 오면 바로 세 줄로 알려 줘",
   "tip": "밖에서도 급한지 바로",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 54,
   "group": "네이버 메일",
   "title": "큰 첨부파일",
   "ask": "첨부 압축파일 잘 받아졌는지 보고 저장해 줘",
   "tip": "깨진 파일 다시 받는 일 줄이기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 55,
   "group": "네이버 메일",
   "title": "답장 초안",
   "ask": "정중하게 거절하는 답장 초안, 보내기 전에 보여 줘",
   "tip": "첫 문장 고민 줄이기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 56,
   "group": "네이버 메일",
   "title": "광고 메일 거르기",
   "ask": "광고는 따로, 꼭 볼 메일만 알려 줘",
   "tip": "볼 것만 남기기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 57,
   "group": "네이버 메일",
   "title": "택배 어디쯤",
   "ask": "주문 메일에서 운송장 찾아 배송 위치 알려 줘",
   "tip": "배송 조회 안 눌러도 돼요",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 58,
   "group": "네이버 메일",
   "title": "공모전 공지",
   "ask": "사무국 메일 오면 바뀐 일정만 알려 줘",
   "tip": "처음부터 다시 안 읽기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 59,
   "group": "네이버 메일",
   "title": "영어 메일",
   "ask": "번역하고 답장 초안도 영어로 써 줘",
   "tip": "숫자·날짜는 직접 확인",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 60,
   "group": "네이버 메일",
   "title": "지원사업 마감",
   "ask": "서류 마감일 D-day로 알려 줘",
   "tip": "거꾸로 세어 미리 준비",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 61,
   "group": "네이버페이·가계부",
   "title": "포인트 이벤트",
   "ask": "오늘 받을 수 있는 포인트 이벤트 알려 줘",
   "tip": "참여 버튼은 직접",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 62,
   "group": "네이버페이·가계부",
   "title": "결제 내역 가계부",
   "ask": "지난달 결제를 식비·쇼핑·구독으로 나눠 줘",
   "tip": "어디에 많이 썼는지",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 63,
   "group": "네이버페이·가계부",
   "title": "구독 결제일",
   "ask": "결제일 사흘 전에 알려 주고 안 쓰는 것 골라 줘",
   "tip": "해지는 직접",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 64,
   "group": "네이버페이·가계부",
   "title": "포인트 잔액",
   "ask": "네이버페이 포인트 얼마 쌓였는지 알려 줘",
   "tip": "전환·출금은 직접",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 65,
   "group": "네이버페이·가계부",
   "title": "세금 고지서",
   "ask": "자동차세·재산세 고지 오면 마감 전에 알려 줘",
   "tip": "납부는 직접",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 66,
   "group": "네이버페이·가계부",
   "title": "현장결제 혜택",
   "ask": "현장결제로 포인트 더 주는 곳 알려 줘",
   "tip": "조금 더 돌려받기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 67,
   "group": "네이버페이·가계부",
   "title": "자동이체 날짜",
   "ask": "보험료·대출 이자 빠지는 날 정리해 줘",
   "tip": "연체 미리 막기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 68,
   "group": "네이버페이·가계부",
   "title": "현금영수증",
   "ask": "올해 현금영수증 어디서 보는지, 빠진 거 봐 줘",
   "tip": "연말에 몰아 찾지 않기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 69,
   "group": "네이버페이·가계부",
   "title": "결제 전 잔액",
   "ask": "결제 전에 네이버페이 머니 잔액 봐 줘",
   "tip": "잔액 부족 멈춤 줄이기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 70,
   "group": "네이버페이·가계부",
   "title": "카드 청구할인",
   "ask": "오늘 사면 어떤 카드가 할인되는지 비교해 줘",
   "tip": "카드 혜택 한 번에",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 71,
   "group": "네이버 부동산",
   "title": "호가·실거래가",
   "ask": "관심 단지 34평 호가랑 실거래가 나란히",
   "tip": "부르는 값과 실제 값",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 72,
   "group": "네이버 부동산",
   "title": "융자 없는 전세",
   "ask": "융자 없고 중개보수 할인 전세만 골라 줘",
   "tip": "조건 맞는 매물만",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 73,
   "group": "네이버 부동산",
   "title": "관리비·주차·학교",
   "ask": "관리비, 세대당 주차, 배정 초등학교",
   "tip": "한 장으로 모아 보기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 74,
   "group": "네이버 부동산",
   "title": "상가 월세",
   "ask": "역 근처 1층 상가 월세·권리금 정리해 줘",
   "tip": "층별로 비교",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 75,
   "group": "네이버 부동산",
   "title": "청약 일정",
   "ask": "이번 달 청약 일정, 자격 확인할 곳",
   "tip": "신청은 청약홈에서 직접",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 76,
   "group": "네이버 부동산",
   "title": "재건축 단계",
   "ask": "이 단지 재건축 어느 단계인지 쉽게",
   "tip": "어려운 단계 이름 풀기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 77,
   "group": "네이버 부동산",
   "title": "등기부 확인",
   "ask": "등기부등본 위험 신호 체크리스트 만들어 줘",
   "tip": "최종 판단은 전문가",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 78,
   "group": "네이버 부동산",
   "title": "전입신고 순서",
   "ask": "전입신고·확정일자 신청 순서 알려 줘",
   "tip": "신청·인증은 직접",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 79,
   "group": "네이버 부동산",
   "title": "주변 시설 거리",
   "ask": "마트·큰 병원·지하철역 걸어서 몇 분?",
   "tip": "지도 여러 번 안 찍기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 80,
   "group": "네이버 부동산",
   "title": "전세가율 계산",
   "ask": "매매가 대비 전세가 비율 계산해 줘",
   "tip": "위험 판단은 전문가와",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 81,
   "group": "스마트스토어 판매자",
   "title": "문의 나누기",
   "ask": "상품·톡톡 문의를 배송·교환·기타로 나눠 줘",
   "tip": "급한 것부터 답하기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 82,
   "group": "스마트스토어 판매자",
   "title": "사과 안내문",
   "ask": "배송 늦어진 손님께 보낼 안내문 초안",
   "tip": "차분한 문장으로",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 83,
   "group": "스마트스토어 판매자",
   "title": "경쟁 가격",
   "ask": "같은 상품 가게들 가격·할인 바뀌면 알려 줘",
   "tip": "하루 종일 안 봐도 돼요",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 84,
   "group": "스마트스토어 판매자",
   "title": "상품명 고치기",
   "ask": "많이 찾는 말 넣어서 상품명 고쳐 줘",
   "tip": "검색에 걸리게",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 85,
   "group": "스마트스토어 판매자",
   "title": "정산 확인",
   "ask": "이번 주 정산 예정 금액·수수료 봐 줘",
   "tip": "이상하면 바로 알아채기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 86,
   "group": "스마트스토어 판매자",
   "title": "나쁜 리뷰 신고",
   "ask": "욕설·거짓 비방 리뷰 신고 절차 알려 줘",
   "tip": "신고는 공식 절차대로",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 87,
   "group": "스마트스토어 판매자",
   "title": "예약 발송",
   "ask": "햇사과 시기 맞춰 예약 발송 거는 법",
   "tip": "출하 전에 주문 받기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 88,
   "group": "스마트스토어 판매자",
   "title": "섬 지역 배송비",
   "ask": "제주·섬 지역 추가 배송비 설정 봐 줘",
   "tip": "배송비 손해 막기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 89,
   "group": "스마트스토어 판매자",
   "title": "따로 오는 안내",
   "ask": "냉장·상온 따로 오는 이유 안내문 써 줘",
   "tip": "같은 질문 줄이기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 90,
   "group": "스마트스토어 판매자",
   "title": "밤·주말 답변",
   "ask": "밤·주말엔 자주 묻는 질문 답이 먼저",
   "tip": "손님 덜 기다리게",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 91,
   "group": "네이버 증권·경제 정보",
   "title": "관심 종목 정리",
   "ask": "관심 종목 어제 마감 가격·아침 소식",
   "tip": "아침에 한 번에",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 92,
   "group": "네이버 증권·경제 정보",
   "title": "공시 쉬운 요약",
   "ask": "공시 올라오면 쉬운 말로 알려 줘",
   "tip": "어려운 문장 풀기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 93,
   "group": "네이버 증권·경제 정보",
   "title": "환율 알림",
   "ask": "달러가 정해 둔 값 밑이면 알려 줘",
   "tip": "환전 시기 정하기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 94,
   "group": "네이버 증권·경제 정보",
   "title": "아침 경제 브리핑",
   "ask": "유가·금값·금리 한 줄씩 알려 줘",
   "tip": "흐름 짧게 따라가기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 95,
   "group": "네이버 증권·경제 정보",
   "title": "ETF 수수료 비교",
   "ask": "AI 관련 ETF 수수료 표로 비교해 줘",
   "tip": "고르는 건 직접",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 96,
   "group": "네이버 증권·경제 정보",
   "title": "재무 용어 풀이",
   "ask": "PER·PBR·ROE 아주 쉽게 설명해 줘",
   "tip": "뉴스 용어 바로 묻기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 97,
   "group": "네이버 증권·경제 정보",
   "title": "배당 날짜 달력",
   "ask": "배당 기준일·지급일 달력에 넣어 줘",
   "tip": "날짜 놓치지 않기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 98,
   "group": "네이버 증권·경제 정보",
   "title": "밤사이 미국 증시",
   "ask": "미국 증시 아침에 세 줄로 알려 줘",
   "tip": "자는 동안 일을 짧게",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 99,
   "group": "네이버 증권·경제 정보",
   "title": "소문은 출처부터",
   "ask": "이 얘기 진짜인지 공시·기사 출처 찾아 줘",
   "tip": "판단은 본인 몫",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 100,
   "group": "네이버 증권·경제 정보",
   "title": "경제 기사 요약",
   "ask": "많이 본 경제 기사 세 개만 세 줄씩",
   "tip": "흐름은 놓치지 않기",
   "url": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
  },
  {
   "no": 101,
   "group": "여행 숙박",
   "title": "숙소 최저가 예약, 실수 막는 요청문",
   "ask": "아래 조건으로 숙소를 찾아서, 가장 싼 곳으로 예약을 준비해 줘.\n\n[내 조건]\n- 지역: (예: 부산 해운대, 해수욕장까지 걸어서 10분 안)\n- 날짜: (예: 12월 19일 토요일 체크인, 12월 20일 일요일 체크아웃, 1박)\n- 인원: (예: 어른 2명, 아이 1명 만 7세), 객실 1개\n- 꼭 필요한 것: (예: 무료 취소, 조식 포함, 주차 무료, 금연)\n- 예산: 세금과 수수료를 다 더해서 (예: 20만 원) 이하\n\n[찾는 방법]\n1. 조건에 맞는 숙소 후보를 3곳 골라 줘.\n2. 후보마다 같은 날짜, 같은 객실, 같은 조건으로 NOL(야놀자), 여기어때, 네이버, 아고다, 부킹닷컴, 트립닷컴, 숙소 공식 홈페이지 가격을 비교해 줘.\n3. 가격은 세금, 봉사료, 수수료를 모두 더해 내가 실제로 내는 최종 금액(원화)으로 비교해 줘.\n4. 내가 지금 바로 쓸 수 있는 쿠폰과 회원 할인만 넣고, 특정 카드나 첫 구매처럼 조건이 붙은 할인은 따로 표시해 줘.\n5. 결과는 숙소 이름, 객실 종류, 예약 사이트, 최종 금액, 무료 취소 마감 날짜와 시각, 조식과 주차 포함 여부를 표로 보여 줘.\n\n[꼭 지켜 줘]\n- 내가 \"이걸로 예약해\"라고 말하기 전에는 결제도 예약 확정도 하지 마.\n- 결제 직전에 체크인과 체크아웃 날짜, 요일, 박 수, 인원, 객실 종류, 최종 금액, 취소 규정을 한 번 더 보여 줘.\n- 환불 불가 상품은 내가 괜찮다고 할 때만 골라 줘.\n- 금액이나 조건이 처음 보여 준 것과 달라지면 멈추고 먼저 알려 줘.\n- 조건에 맞는 곳이 없으면 비슷한 것으로 바꾸지 말고, 무엇이 안 맞는지 알려 줘.\n- 예약이 끝나면 예약 번호와 확인 메일을 확인해서 알려 주고, 체크인 날짜와 무료 취소 마감일을 캘린더에 넣어 줘.",
   "tip": "괄호 안의 예시만 내 조건으로 바꿔서 통째로 보내요. 조건, 비교 기준, 멈출 지점을 한 번에 알려 줘서 날짜·인원 실수와 숨은 추가 요금을 줄여요.",
   "url": "https://pickle.com/help/tasks/confirm-before-payment",
   "by": "쏭리즈 정리",
   "long": true
  },
  {
   "no": 102,
   "group": "여행 숙박",
   "title": "같은 숙소, 사이트별 가격",
   "ask": "○○호텔 12월 19일 1박, 어른 2명, 같은 객실로 NOL·여기어때·아고다·부킹닷컴·트립닷컴·공식 홈페이지 가격을 세금 포함 최종 금액으로 비교해 줘. 예약은 하지 마",
   "tip": "조사만 먼저 맡기기",
   "url": "https://pickle.com/help/tasks/confirm-before-payment",
   "by": "쏭리즈 정리"
  },
  {
   "no": 103,
   "group": "여행 숙박",
   "title": "무료 취소만 보기",
   "ask": "무료 취소 되는 객실만 골라서, 취소 마감이 늦은 순으로 보여 줘",
   "tip": "계획이 바뀌어도 안전하게",
   "url": "https://pickle.com/help/tasks/confirm-before-payment",
   "by": "쏭리즈 정리"
  },
  {
   "no": 104,
   "group": "여행 숙박",
   "title": "가격 내려가면 알림",
   "ask": "매일 아침 9시에 이 숙소 12월 19일 1박 요금을 확인해서, 15만 원 아래로 내려가면 알려 줘. 예약은 내가 승인하면 해 줘",
   "tip": "매일 새로고침 안 해도 돼요",
   "url": "https://pickle.com/help/tasks/confirm-before-payment",
   "by": "쏭리즈 정리"
  },
  {
   "no": 105,
   "group": "여행 숙박",
   "title": "결제 직전 다시 보기",
   "ask": "결제 누르기 전에 날짜, 요일, 박 수, 인원, 객실, 최종 금액, 취소 규정을 내가 처음 말한 조건과 하나씩 맞춰서 보여 줘",
   "tip": "날짜·인원 실수 막기",
   "url": "https://pickle.com/help/tasks/confirm-before-payment",
   "by": "쏭리즈 정리"
  },
  {
   "no": 106,
   "group": "여행 숙박",
   "title": "예약 뒤 확인 메일 맞춰 보기",
   "ask": "방금 예약한 숙소 확인 메일을 찾아서 날짜, 인원, 금액이 맞는지 보고, 체크인 날과 무료 취소 마감일을 캘린더에 넣어 줘",
   "tip": "메일·캘린더 연결이 필요해요",
   "url": "https://pickle.com/help/tasks/confirm-before-payment",
   "by": "쏭리즈 정리"
  },
  {
   "no": 107,
   "group": "여행 숙박",
   "title": "해외 숙소 결제 통화",
   "ask": "이 해외 숙소는 현지 통화 결제와 원화 결제 중 어느 쪽이 싼지, 현지에서 따로 내는 세금이나 리조트 요금이 있는지 같이 알려 줘",
   "tip": "도착해서 내는 돈까지 확인",
   "url": "https://pickle.com/help/tasks/confirm-before-payment",
   "by": "쏭리즈 정리"
  },
  {
   "no": 108,
   "group": "여행 숙박",
   "title": "숙소에 전화로 확인",
   "ask": "숙소에 전화해서 일찍 체크인할 수 있는지, 주차 요금이 얼마인지, 아이 침구를 추가할 수 있는지 물어봐 줘",
   "tip": "전화로만 되는 확인",
   "url": "https://pickle.com/help/tasks/confirm-before-payment",
   "by": "쏭리즈 정리"
  },
  {
   "no": 109,
   "group": "여행 숙박",
   "title": "더 싼 요금 다시 찾기",
   "ask": "이미 예약한 숙소가 아직 무료 취소 기간이야. 같은 객실이 더 싸게 나온 곳이 있으면 차액과 함께 알려 줘. 취소와 다시 예약은 내가 승인하면 해 줘",
   "tip": "무료 취소 기한 안에서만",
   "url": "https://pickle.com/help/tasks/confirm-before-payment",
   "by": "쏭리즈 정리"
  }
 ],
 "ideaSource": "https://www.threads.com/@autowanseong/post/DfEWBbJiasq"
};
