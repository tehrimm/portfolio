const DESKTOP_THREAD =
  'M 101 371 C 84 355 86 326 86 300 V 272 Q 86 240 118 240 H 476 Q 508 240 508 272 V 588 Q 508 620 476 620 H 118 Q 86 620 86 588 V 420 C 86 399 101 389 120 394 C 225 422 390 425 510 392 C 530 387 538 370 538 345 V 275 Q 538 242 571 242 H 1078 Q 1110 242 1110 274 V 585 Q 1110 618 1078 618 H 572 Q 538 618 538 585 V 428 C 538 400 556 388 580 392 C 770 424 930 340 1077 214 C 1088 204 1094 198 1100 198';

const MOBILE_THREAD =
  'M 98 375 C 50 370 30 360 30 330 V 234 Q 30 202 62 202 H 1138 Q 1170 202 1170 234 V 468 Q 1170 500 1138 500 H 62 Q 30 500 30 468 V 420 C 30 402 48 392 68 398 C 250 430 850 430 1165 500 C 1180 510 1170 535 1170 558 V 814 Q 1170 846 1138 846 H 62 Q 30 846 30 814 V 560 Q 30 530 62 530 H 1138 Q 1170 530 1170 558 C 1170 390 1140 255 1100 194';

const HOME_THREAD =
  'M 323 539 C 311 535 307 525 315 518 C 325 509 338 519 332 529 C 328 536 319 534 318 527 C 320 550 337 562 355 552 C 373 542 385 526 390 526 C 412 538 431 516 416 501 C 404 489 388 503 396 515 C 409 535 439 527 453 508 C 470 485 449 468 433 480 C 419 490 430 510 447 506 C 470 500 481 478 501 480 C 522 482 523 507 504 514 C 485 521 474 500 489 490 C 506 478 527 495 542 509 C 559 525 582 522 594 505 C 607 487 589 469 574 479 C 558 490 572 509 587 505 C 607 501 621 479 641 480 C 662 481 665 505 647 513 C 628 521 616 501 630 490 C 650 475 669 493 685 507 C 704 524 725 515 734 498 C 744 479 727 464 711 475 C 696 485 708 504 724 500 C 748 493 763 473 784 477 C 806 481 808 504 789 512 C 770 520 758 501 773 489 C 791 475 812 492 829 506 C 849 523 872 511 879 493 C 886 474 869 462 853 473 C 837 484 849 501 864 497 C 886 491 901 468 922 470 C 943 472 946 496 927 504 C 908 512 896 493 911 481 C 930 466 951 483 968 497 C 988 514 1010 501 1016 483 C 1022 464 1004 453 989 465 C 974 477 987 493 1002 488 C 1023 482 1037 458 1059 460 C 1080 462 1083 486 1064 494 C 1045 502 1033 483 1048 471 C 1065 457 1083 472 1094 338';

function HumanHand({ className, flip = false, gradientId, tone = 'neutral' }) {
  const palette =
    tone === 'plum'
      ? {
          light: '#e5c7d5',
          mid: '#a9769a',
          dark: '#452f5f',
          outline: '#c8b4db',
          crease: '#452f5f',
          highlight: '#f4e3eb',
        }
      : {
          light: '#e9e0e1',
          mid: '#b9adaf',
          dark: '#76696e',
          outline: '#493d42',
          crease: '#67575d',
          highlight: '#f5eded',
        };

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      viewBox="0 0 130 150"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.light} />
          <stop offset="48%" stopColor={palette.mid} />
          <stop offset="100%" stopColor={palette.dark} />
        </linearGradient>
      </defs>
      <g transform={flip ? 'translate(130 150) rotate(180)' : undefined}>
        <path
          d="M18 150c3-18 9-35 18-51l13-22c5-8 8-17 13-23 6-9 14-15 23-21l18-16c6-6 12-6 16-2 4 5 0 10-4 14L98 44c10-5 20-9 25-4 4 4 1 9-3 12l-17 14c9-5 17-6 21-2 4 5 0 9-5 12l-17 11c7-3 14-2 16 3 2 5-3 9-7 12l-18 12c-7 5-12 14-16 24l-5 16Z"
          fill={`url(#${gradientId})`}
          stroke={palette.outline}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M72 83c-7-6-13-13-18-19-4-5-10-4-13 0-4 5-1 10 3 14l11 13c4 5 10 5 14 1l14-15c8-8 16-13 23-17l11-22c3-5 2-10-2-11-5-1-8 3-11 7L91 49M82 53c7 3 12 9 14 16m-24-3c7 1 13 5 16 11m-20 1c8-1 15 2 20 8m-31-1c-1 10 5 18 14 21m-34 25c11 1 22 6 31 13"
          fill={`url(#${gradientId})`}
          stroke={palette.outline}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M84 43c5 1 9 4 11 8m9-14c4 0 7 2 9 5m-9 19c4 0 8 2 10 5m-8 20c4-1 7 0 9 3m-45 5c6-5 13-7 19-6m-20 17c7-3 15-2 21 2m-43 22c9 2 16 6 22 11"
          stroke={palette.crease}
          strokeOpacity=".75"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M108 18c3-3 7-4 10-2m4 18c3-3 6-4 9-3m-17 22c3-3 6-4 9-3m-64 8c2-3 5-4 8-3m-5 75c10 2 20 6 29 12"
          stroke={palette.highlight}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function HomeHand({ className, flip = false }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      viewBox="0 0 414 455"
      preserveAspectRatio="none"
      fill="none"
    >
      <g transform={flip ? 'translate(414 455) rotate(180)' : undefined}>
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
    </svg>
  );
}

function Thread({ path, filterId }) {
  return (
    <>
      <path
        d={path}
        stroke="#ff2a4b"
        strokeOpacity="0.22"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={path}
        stroke="#ff2a4b"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="16 12"
        filter={`url(#${filterId})`}
        className="animate-thread-flow"
      />
    </>
  );
}

function ContactString() {
  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-85 lg:block"
        viewBox="0 0 1200 720"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <filter id="contactRedGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <Thread path={DESKTOP_THREAD} filterId="contactRedGlow" />
        <circle cx="508" cy="272" r="4" fill="#ff2a4b" />
        <circle cx="538" cy="428" r="4" fill="#ff2a4b" />
      </svg>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <HumanHand
          className="left-[-1.42%] top-[51.53%] w-[10.833%] -translate-y-[16.667%]"
          gradientId="desktopHandSkinLeft"
        />
        <HumanHand
          className="right-[-1.25%] top-[27.5%] w-[10.833%] -translate-y-[83.333%]"
          gradientId="desktopHandSkinRight"
          flip
        />
      </div>

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-85 lg:hidden"
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <filter id="mobileRedGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <Thread path={MOBILE_THREAD} filterId="mobileRedGlow" />
        <circle cx="402" cy="558" r="3.5" fill="#ff2a4b" />
      </svg>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 lg:hidden">
        <HumanHand
          className="left-[-1.42%] top-[41.667%] w-[10.833%] -translate-y-[16.667%]"
          gradientId="mobileHandSkinLeft"
        />
        <HumanHand
          className="right-[-1.25%] top-[21.556%] w-[10.833%] -translate-y-[83.333%]"
          gradientId="mobileHandSkinRight"
          flip
        />
      </div>
    </>
  );
}

function HomeString() {
  const handLoops = [
    'M 323 539 C 311 534 308 524 315 518 C 324 510 336 518 332 527 C 328 535 319 533 318 526 C 318 521 324 519 328 523',
    'M 300 658 C 290 654 289 644 297 640 C 306 636 314 645 310 653 C 306 661 296 660 295 653 C 294 648 300 646 304 650',
    'M 269 713 C 259 710 256 700 264 695 C 273 690 282 698 278 706 C 274 714 265 713 264 706 C 263 702 269 700 273 704',
    'M 198 729 C 188 726 186 716 193 711 C 202 706 211 714 207 722 C 203 730 194 729 193 722 C 192 718 198 716 202 720',
    'M 1094 338 C 1084 335 1080 325 1087 318 C 1095 310 1107 318 1104 327 C 1101 335 1092 333 1091 326 C 1090 322 1096 319 1100 323',
    'M 1152 171 C 1142 168 1139 158 1147 153 C 1156 148 1164 156 1160 164 C 1157 172 1148 171 1147 164 C 1146 160 1152 158 1156 162',
    'M 1195 155 C 1185 152 1182 142 1190 137 C 1199 132 1207 140 1203 148 C 1200 156 1191 155 1190 148 C 1189 144 1195 142 1199 146',
    'M 1234 155 C 1224 152 1221 142 1229 137 C 1238 132 1246 140 1242 148 C 1239 156 1230 155 1229 148 C 1228 144 1234 142 1238 146',
  ];

  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] hidden h-full w-full opacity-75 lg:block"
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
          d={HOME_THREAD}
          stroke="#ff2a4b"
          strokeOpacity=".22"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#homeRedGlow)"
        />
        <path
          d={HOME_THREAD}
          stroke="#ff2a4b"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden lg:block">
        <HomeHand
          className="bottom-0 left-0 h-[43.2%] w-[24.5%]"
        />
        <HomeHand
          className="right-0 top-0 h-[41.1%] w-[26%]"
          flip
        />
      </div>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] hidden h-full w-full opacity-75 lg:block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        {handLoops.map((path, index) => (
          <path
            key={index}
            d={path}
            stroke="#ff2a4b"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#homeRedGlow)"
          />
        ))}
      </svg>
      <div className="lg:hidden">
        <AmbientString />
      </div>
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
