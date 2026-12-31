const MOBILE_THREAD =
  'M 212 852 C 320 880 450 810 520 760 C 650 690 770 720 800 590 C 820 470 900 410 930 330 C 950 260 1000 230 1026 160';

const MOBILE_HOME_PAGE_THREAD =
  'M 212 826 C 320 850 450 790 520 740 C 650 690 770 720 800 590 C 820 470 900 410 930 330 C 950 260 970 170 988 70';

const MOBILE_HOME_PAGE_THREAD_BACK =
  'M 198 824 C 205 831 215 833 223 827 M 978 66 C 985 73 995 75 1002 70';

const HOME_THREAD =
  'M 252 721 C 308 737 325 705 389 699 C 451 693 478 739 543 716 C 606 694 622 642 680 628 C 739 614 773 669 833 650 C 892 632 902 576 951 553 C 1000 530 1038 558 1073 515 C 1105 475 1088 402 1118 340 C 1141 294 1150 228 1173 169';

const HOME_THREAD_BACK =
  'M 235 719 C 245 726 256 729 268 725 M 1164 165 C 1173 171 1181 174 1189 169';

const CONTACT_HOME_THREAD =
  'M 162 776 C 218 792 325 705 389 699 C 451 693 478 739 543 716 C 606 694 622 642 680 628 C 739 614 773 669 833 650 C 892 632 902 576 951 553 C 1000 530 1038 558 1073 515 C 1105 475 1088 402 1118 340 C 1141 294 1170 260 1198 251';

const CONTACT_HOME_THREAD_BACK =
  'M 145 774 C 155 781 166 783 178 779 M 1189 247 C 1198 253 1206 256 1214 251';

const HOME_THREAD_FRONT = [
  'M 230 735 C 219 731 215 721 220 714 C 226 706 238 708 243 716 C 248 724 245 734 237 738 C 229 742 220 736 222 728 C 224 721 234 719 239 724 C 245 730 241 739 234 742 C 226 746 216 741 216 733 C 215 725 224 718 232 721 C 240 724 243 735 238 742 C 233 750 220 750 215 741',
  'M 1195 155 C 1184 151 1181 141 1187 134 C 1194 126 1207 130 1212 138 C 1217 147 1213 157 1205 160 C 1197 163 1188 156 1191 148 C 1194 141 1204 140 1209 146 C 1214 153 1208 162 1200 164 C 1191 166 1183 158 1185 150 C 1187 142 1197 138 1204 143 C 1212 148 1211 159 1205 164',
  'M 226 735 C 222 731 224 726 229 726 C 234 726 236 731 232 734 C 228 736 225 733 228 730 C 231 728 236 731 236 735 C 236 740 230 743 226 740',
  'M 1191 155 C 1187 151 1189 146 1194 146 C 1199 146 1201 151 1197 154 C 1193 156 1190 153 1193 150 C 1196 148 1201 151 1201 155 C 1201 160 1195 163 1191 160',
];

const MOBILE_HOME_THREAD_FRONT = [
  'M 68 434 C 57 430 55 420 61 414 C 68 408 79 412 82 420 C 85 428 79 436 71 438 C 63 440 57 434 60 427 C 63 420 72 419 77 425 C 82 431 77 438 70 440 C 62 442 56 436 57 429 C 58 421 67 417 74 421 C 81 425 82 435 76 441 C 70 447 59 445 55 439',
  'M 1130 135 C 1119 131 1117 121 1123 115 C 1130 109 1141 113 1144 121 C 1147 129 1141 137 1133 139 C 1125 141 1119 135 1122 128 C 1125 121 1134 120 1139 126 C 1144 132 1139 139 1132 141 C 1124 143 1118 137 1119 130 C 1120 122 1129 118 1136 122 C 1143 126 1144 136 1138 142 C 1132 148 1121 146 1117 140',
  'M 63 434 C 59 430 61 425 66 425 C 71 425 73 430 69 433 C 65 435 62 432 65 429 C 68 427 73 430 73 434 C 73 439 67 442 63 439',
  'M 1125 135 C 1121 131 1123 126 1128 126 C 1133 126 1135 131 1131 134 C 1127 136 1124 133 1127 130 C 1130 128 1135 131 1135 135 C 1135 140 1129 143 1125 140',
];

function HomeHand({ className, flip = false, pointDownLeft = false }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      viewBox="0 0 414 455"
      preserveAspectRatio="none"
      fill="none"
    >
      <g
        transform={
          pointDownLeft
            ? 'translate(207 227.5) rotate(-90) translate(-207 -227.5)'
            : undefined
        }
      >
        <g transform={flip ? 'translate(414 0) scale(-1 1)' : undefined}>
          <path d="M40 380C69 346 90 307 127 285C147 273 161 265 177 258C188 253 199 254 208 253C217 252 226 256 228 264C231 275 223 282 212 285C197 289 182 290 171 299C157 311 152 330 139 346C118 370 92 385 60 397L40 380Z" fill="#42305C" />
          <path d="M134 296C149 278 163 268 180 261C192 256 200 258 210 256C219 255 224 259 225 264C226 271 219 278 208 281C193 285 179 284 168 294C169 285 171 278 178 270C162 276 147 286 134 296Z" fill="#A17898" />
          <path d="M187 263C196 260 204 261 211 259M149 307C145 318 139 328 131 336" strokeWidth="1.3" strokeLinecap="round" stroke="#C5B5D8" />
          <path d="M113 245C139 225 159 210 182 202C195 198 206 205 218 211L244 224C252 229 254 239 258 247C261 254 266 260 271 265C274 269 271 275 266 277C257 281 247 276 240 268C233 261 229 252 223 247C211 242 197 240 185 233C167 240 150 258 128 264L113 245Z" fill="#42305C" />
          <path d="M197 209C214 214 229 221 241 230C249 237 251 250 257 257C250 255 244 247 238 241C230 233 213 230 203 222L197 209Z" fill="#A17898" />
          <path d="M60 226C74 201 90 179 111 164C139 144 165 121 192 99C203 89 211 83 223 81C247 77 275 65 300 57C311 52 318 51 330 50C348 49 364 43 377 39C381 38 384 41 383 46C382 58 367 70 353 76C342 81 328 84 316 86C292 99 267 109 244 120C231 126 222 135 211 145L155 201L101 235L60 226Z" fill="#A17898" />
          <path d="M98 200C128 173 163 150 192 123C204 112 215 101 229 99C219 108 216 116 214 123C236 108 277 92 305 77C321 77 337 71 350 68C365 63 377 55 383 46C382 58 367 70 353 76C342 81 328 84 316 86C292 99 267 109 244 120C231 126 222 135 211 145L155 201L101 235L98 200Z" fill="#42305C" />
          <path d="M117 162C146 140 174 114 198 95C206 89 215 84 224 84C218 88 213 93 211 98C199 100 189 108 176 118L117 162Z" fill="#E0C8D4" />
          <path d="M232 83C253 77 281 64 304 59C297 65 286 70 273 74C257 79 244 85 232 88V83Z" fill="#E0C8D4" />
          <path d="M335 55C348 49 366 45 378 41C376 49 364 55 353 58C345 61 337 61 335 58C334 57 334 56 335 55Z" fill="#E0C8D4" />
          <path d="M308 60C314 61 317 66 317 71M214 97C218 91 223 88 228 87" strokeWidth="1.4" strokeLinecap="round" stroke="#C5B5D8" />
          <path d="M0 328C27 290 54 248 76 206C86 186 94 168 111 160C127 152 142 159 160 155C181 151 199 143 217 136C228 131 239 130 250 134C268 139 287 141 303 148C315 152 321 160 331 167C338 172 347 176 355 179C360 182 358 189 353 193C346 200 336 200 326 196C312 191 302 183 291 179C274 177 252 173 237 168C223 169 206 180 191 188C175 198 164 215 155 231C147 244 152 256 149 269C145 282 133 290 129 305C120 335 112 362 91 382C77 397 66 428 57 455H0V328Z" fill="#A17898" />
          <path d="M0 412C23 382 45 356 68 335C87 317 101 298 109 274C114 258 116 240 125 226C139 204 162 194 181 187C204 179 223 161 239 158C255 163 276 168 293 168C306 173 317 183 330 188C340 192 350 192 358 184C358 190 351 197 345 198C337 201 326 197 317 192C307 187 299 182 291 179C274 177 252 173 237 168C223 169 206 180 191 188C175 198 164 215 155 231C147 244 152 256 149 269C145 282 133 290 129 305C120 335 112 362 91 382C77 397 66 428 57 455H0V412Z" fill="#42305C" />
          <path d="M0 346C32 299 61 252 86 204C96 185 103 170 117 165C129 160 145 164 161 160C150 167 131 170 119 179C98 194 89 217 74 237C49 272 27 314 0 352V346Z" fill="#E0C8D4" />
          <path d="M54 280C75 249 95 212 114 193C126 181 142 178 159 173C183 166 208 149 225 141C211 154 196 164 174 174C154 183 139 187 126 197C101 215 80 253 54 280Z" fill="#E0C8D4" />
          <path d="M237 137C249 137 260 142 270 144C281 146 292 148 300 153C283 150 269 151 253 146C247 144 241 141 237 142V137Z" fill="#E0C8D4" />
          <path d="M332 171C340 175 349 179 355 181C351 185 344 184 338 180C335 178 332 175 332 171Z" fill="#E0C8D4" />
          <path d="M15 344C35 315 51 290 64 267M96 204C102 192 110 184 118 180M226 147C228 142 231 138 235 136M298 155C302 156 305 160 306 164M18 407C39 384 58 363 77 347" strokeWidth="1.5" strokeLinecap="round" stroke="#C5B5D8" />
          <path d="M64 306C82 274 94 242 113 219C125 205 137 199 152 196C171 191 191 181 208 175C221 170 230 174 240 179C256 187 274 191 286 202C295 211 302 223 312 231C316 235 322 240 319 245C315 252 304 253 296 249C282 244 273 230 263 223C247 218 231 214 217 206C200 211 180 222 163 228C148 233 142 241 136 255C130 268 120 277 111 285C98 296 90 309 81 322L64 306Z" fill="#A17898" />
          <path d="M80 322C95 293 106 277 119 261C128 249 129 237 141 227C151 218 170 216 188 207C203 200 212 199 218 191C230 200 253 207 268 213C279 220 290 238 302 243C308 246 315 246 320 242C320 250 309 253 301 251C286 248 275 232 263 223C247 218 231 214 217 206C200 211 180 222 163 228C148 233 142 241 136 255C130 268 120 277 111 285C98 296 90 309 81 322H80Z" fill="#42305C" />
          <path d="M89 266C102 240 113 218 131 207C141 200 152 201 164 196C179 191 193 183 208 179C200 186 189 192 174 199C157 206 143 207 130 217C113 229 102 248 89 266Z" fill="#E0C8D4" />
          <path d="M298 222C304 229 313 234 317 241C310 241 302 233 298 222Z" fill="#E0C8D4" />
          <path d="M211 187C213 182 216 179 220 178M218 188C220 183 223 180 226 179M275 202C280 204 283 208 285 212" strokeWidth="1.4" strokeLinecap="round" stroke="#C5B5D8" />
        </g>
      </g>
    </svg>
  );
}

function ContactString() {
  return (
    <>
      <div className="hidden lg:block">
        <HomeString contact />
      </div>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-85 lg:hidden"
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <filter id="mobileContactRedGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
            d="M 198 850 C 205 857 215 859 223 853 M 1016 156 C 1023 163 1033 165 1040 160"
          stroke="#ff2a4b"
          strokeWidth="2"
          strokeLinecap="round"
        />
          <path
            d={MOBILE_THREAD}
            stroke="#ff2a4b"
            strokeOpacity=".2"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#mobileContactRedGlow)"
          />
          <path
            d={MOBILE_THREAD}
            stroke="#ff2a4b"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#mobileContactRedGlow)"
          />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 lg:hidden"
      >
        <HomeHand
          className="bottom-[2%] left-[2%] w-[24%] sm:w-[16%]"
        />
        <HomeHand
          className="right-[2%] top-[5%] w-[24%] sm:w-[16%]"
          flip
          pointDownLeft
        />
      </div>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[25] h-full w-full opacity-75 lg:hidden"
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
        fill="none"
      >
        {MOBILE_HOME_THREAD_FRONT.map((path, index) => (
          <g
            key={index}
            transform={
              index % 2 === 0 ? 'translate(144 418)' : 'translate(-104 25)'
            }
          >
            <path
              d={path}
              stroke="#35151f"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={path}
              stroke="#f12c49"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#mobileContactRedGlow)"
            />
            <path
              d={path}
              stroke="#ffc2cb"
              strokeOpacity=".72"
              strokeWidth=".65"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    </>
  );
}

function HomeString({ contact = false }) {
  const thread = contact ? CONTACT_HOME_THREAD : HOME_THREAD;
  const threadBack = contact ? CONTACT_HOME_THREAD_BACK : HOME_THREAD_BACK;

  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full opacity-90 lg:block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <filter id="homeRedGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d={threadBack}
          stroke="#ff2a4b"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={thread}
          stroke="#ff2a4b"
          strokeOpacity=".2"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#homeRedGlow)"
        />
        <path
          d={thread}
          stroke="#ff2a4b"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
      >
        <HomeHand
          className={`${contact ? 'left-[-1.5%]' : 'left-[1.5%]'} ${
            contact
              ? 'bottom-[-4%] h-[42.8%] w-[19.5%]'
              : 'bottom-[1.5%] h-[43.2%] w-[24.5%]'
          }`}
        />
        <HomeHand
          className="right-[1.5%] top-[1.5%] h-[41.1%] w-[26%]"
          flip
          pointDownLeft={contact}
        />
      </div>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[25] hidden h-full w-full opacity-75 lg:block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        {HOME_THREAD_FRONT.map((path, index) => (
          <g
            key={index}
            transform={
              index % 2 === 0
                ? contact
                  ? 'translate(-68 41)'
                  : 'translate(22 -14)'
                : contact
                ? 'translate(3 96)'
                : 'translate(-22 14)'
            }
          >
            <path
              d={path}
              stroke="#35151f"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={path}
              stroke="#f12c49"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#homeRedGlow)"
            />
            <path
              d={path}
              stroke="#ffc2cb"
              strokeOpacity=".72"
              strokeWidth=".65"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
      <div className="lg:hidden">
        {contact ? <AmbientString /> : <MobileHomeString />}
      </div>
    </>
  );
}

function MobileHomeString() {
  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-90"
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <filter id="mobileHomeRedGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d={MOBILE_HOME_PAGE_THREAD_BACK}
          stroke="#ff2a4b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d={MOBILE_HOME_PAGE_THREAD}
          stroke="#ff2a4b"
          strokeOpacity=".2"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#mobileHomeRedGlow)"
        />
        <path
          d={MOBILE_HOME_PAGE_THREAD}
          stroke="#ff2a4b"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#mobileHomeRedGlow)"
        />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
      >
        <HomeHand className="bottom-[2%] left-[2%] h-[15%] w-[24%]" />
        <HomeHand className="right-[2%] top-[1.5%] h-[15%] w-[24%]" flip />
      </div>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[25] h-full w-full opacity-75"
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
        fill="none"
      >
        {MOBILE_HOME_THREAD_FRONT.map((path, index) => (
          <g
            key={index}
            transform={
              index % 2 === 0 ? 'translate(144 392)' : 'translate(-142 -65)'
            }
          >
            <path
              d={path}
              stroke="#35151f"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={path}
              stroke="#f12c49"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#mobileHomeRedGlow)"
            />
            <path
              d={path}
              stroke="#ffc2cb"
              strokeOpacity=".72"
              strokeWidth=".65"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    </>
  );
}

function AmbientString() {
  const path = 'M -20 310 C 200 120, 420 390, 620 200 S 980 60, 1220 260';

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
      viewBox="0 0 1200 420"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <filter id="redGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d={path}
        stroke="#ff2a4b"
        strokeOpacity="0.18"
        strokeWidth="6"
      />
      <path
        d={path}
        stroke="#ff2a4b"
        strokeWidth="2.2"
        strokeLinecap="round"
        filter="url(#redGlow)"
        className="animate-thread-flow"
        strokeDasharray="16 10"
      />
      <circle cx="290" cy="242" r="4" fill="#ff2a4b" filter="url(#redGlow)" />
      <circle cx="620" cy="200" r="5" fill="#ff2a4b" filter="url(#redGlow)" />
      <circle cx="945" cy="138" r="4" fill="#ff2a4b" filter="url(#redGlow)" />
    </svg>
  );
}

export function RedStringOfFate({ variant = 'ambient' }) {
  if (variant === 'contact') return <ContactString />;
  if (variant === 'home') return <HomeString />;
  return <AmbientString />;
}
