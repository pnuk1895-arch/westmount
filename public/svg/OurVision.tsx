export function MountainBackground() {
    return (
        <div
            aria-hidden="true"
            className="
                pointer-events-none absolute left-1/2 top-0
                -z-10 h-48 w-screen -translate-x-1/2
                overflow-hidden opacity-70
                md:h-64 lg:h-80
            "
        >
            <svg
                viewBox="0 0 1440 320"
                preserveAspectRatio="xMidYMid slice"
                className="size-full"
            >
                <defs>
                    <linearGradient
                        id="vision-mountain-fade"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                    >
                        <stop
                            offset="0%"
                            stopColor="#DCE6DC"
                            stopOpacity="1"
                        />
                        <stop
                            offset="100%"
                            stopColor="#DCE6DC"
                            stopOpacity="0"
                        />
                    </linearGradient>
                </defs>

                {/* Main mountain range */}

                <path
                    d="
                        M0 220
                        L110 165
                        L220 82
                        L310 135
                        L420 180
                        L550 115
                        L730 12
                        L850 100
                        L940 145
                        L1070 65
                        L1190 140
                        L1300 185
                        L1440 225
                        V320 H0 Z
                    "
                    fill="url(#vision-mountain-fade)"
                />

                {/* Secondary mountain layer */}

                <path
                    d="
                        M0 260
                        L170 190
                        L300 225
                        L460 160
                        L620 220
                        L800 130
                        L980 215
                        L1150 175
                        L1440 260
                        V320 H0 Z
                    "
                    fill="url(#vision-mountain-fade)"
                    opacity="0.6"
                />

                {/* Mountain ridge details */}

                <g
                    fill="none"
                    stroke="#F7F5EF"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    opacity="0.9"
                >
                    <path d="M220 82 L195 125 L235 112 L265 150" />
                    <path d="M730 12 L670 100 L725 65 L765 115 L850 100" />
                    <path d="M730 12 L790 85 L815 95 L850 140" />
                    <path d="M1070 65 L1040 110 L1085 92 L1130 140" />
                    <path d="M550 115 L520 155 L570 140 L620 180" />
                </g>
            </svg>
        </div>
    );
}


export function BottomWaves() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 1440 140"
            preserveAspectRatio="none"
            className="
                pointer-events-none block h-14 w-full
                sm:h-20 md:h-24 lg:h-32
            "
        >
            {/* Sage background wave */}

            <path
                d="
                    M0 25
                    C240 -15 400 110 650 105
                    C900 45 1030 135 1200 110
                    C1320 90 1400 45 1440 30
                    V140 H0 Z
                "
                fill="#DCE6DC"
            />

            {/* Forest green foreground wave */}

            <path
                d="
                    M0 70
                    C270 10 490 155 790 130
                    C1080 125 1230 25 1440 20
                    V140 H0 Z
                "
                fill="#09271C"
            />

            {/* Orange outline */}

            <path
                d="
                    M0 70
                    C270 10 490 155 790 130
                    C1080 125 1230 25 1440 20
                "
                fill="none"
                stroke="#F58220"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    );
}