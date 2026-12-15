"use client";

import { useEffect, useRef } from "react";
import { useFramePlayback } from "../motion/use-frame-playback";

// Three outlines of one blob with identical path commands, so SMIL can morph between them.
// viewBox units map onto the HeroArt box: x = percent * 12.16, y = percent * 10.
const CLOUD_SHAPES = [
  "M85 450C77 427 65 401 66 377C66 353 76 324 90 305C103 286 129 274 149 261C169 248 189 240 209 227C228 213 245 194 266 182C286 170 310 158 333 155C356 152 381 162 404 166C428 170 450 178 474 178C497 177 523 170 546 164C569 158 590 146 613 142C636 138 660 138 684 139C709 140 734 148 757 148C781 149 804 146 827 142C851 138 875 128 898 126C922 124 947 125 970 130C993 135 1015 149 1036 158C1058 167 1079 173 1101 183C1122 193 1151 200 1166 218C1181 236 1190 266 1191 290C1191 315 1177 340 1170 363C1163 387 1152 410 1148 432C1144 455 1150 478 1146 501C1142 523 1136 550 1122 569C1108 587 1084 601 1062 611C1040 620 1014 620 991 626C968 633 946 640 924 649C902 659 882 675 860 684C837 693 814 701 790 703C766 705 741 697 716 695C692 693 668 688 644 691C621 694 599 704 575 712C552 720 529 733 506 737C482 741 457 739 434 736C410 732 387 721 364 715C341 709 318 704 295 699C272 694 246 694 224 685C202 676 178 663 163 645C147 628 138 603 129 581C121 560 121 538 113 516C106 494 93 473 85 450Z",
  "M64 452C65 427 77 402 84 379C92 357 101 337 110 317C120 297 127 276 141 257C155 239 174 220 194 207C214 194 238 186 261 179C284 171 308 168 332 164C355 160 378 157 402 154C425 151 451 148 475 148C498 149 521 155 545 159C569 163 594 171 619 171C643 172 667 168 690 161C713 154 734 139 757 131C781 123 805 113 829 112C853 110 878 115 902 120C926 125 949 135 972 140C996 145 1019 146 1043 150C1067 154 1095 154 1116 165C1136 177 1159 198 1167 219C1175 240 1165 268 1164 292C1164 316 1159 338 1162 362C1164 386 1177 410 1180 435C1183 460 1189 490 1180 512C1171 535 1146 554 1126 568C1105 582 1080 586 1058 596C1036 606 1016 617 995 628C974 640 953 655 931 664C908 672 884 676 860 678C836 681 811 677 787 680C763 683 740 689 717 697C694 705 672 720 649 727C625 735 601 741 577 741C553 741 528 732 503 727C479 722 456 714 432 712C408 710 385 716 361 716C337 717 310 720 287 715C264 710 241 697 221 683C202 670 186 651 168 635C151 619 133 605 117 587C102 569 84 548 75 525C66 503 62 476 64 452Z",
  "M105 448C104 425 99 404 96 380C94 356 84 327 90 305C97 282 115 256 135 243C154 229 184 228 208 221C231 214 254 210 276 200C297 191 314 173 336 164C358 156 383 149 406 149C429 150 452 162 476 168C499 174 523 185 547 185C570 185 594 175 617 166C640 157 659 138 682 130C705 123 730 120 754 122C778 123 802 136 826 140C850 145 873 149 896 149C920 149 943 141 967 140C991 139 1016 137 1039 143C1062 149 1084 163 1102 177C1120 192 1134 210 1146 229C1157 248 1164 270 1171 293C1177 315 1183 341 1183 364C1184 388 1179 413 1172 435C1165 458 1152 480 1140 499C1128 518 1115 532 1101 549C1087 567 1074 588 1056 603C1038 619 1017 634 995 642C973 651 948 652 924 655C901 659 876 659 854 665C831 670 809 682 787 690C764 698 742 710 719 713C696 717 671 715 647 712C623 710 599 701 575 700C551 699 528 701 505 707C482 712 459 725 435 730C411 735 385 739 362 735C339 731 316 716 295 705C273 694 255 679 234 668C214 656 191 650 171 638C151 625 127 610 115 591C103 571 102 543 100 519C98 496 106 472 105 448Z",
] as const;
const MORPH_VALUES = [...CLOUD_SHAPES, CLOUD_SHAPES[0]].join(";");
const MORPH_EASE = "0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1";

export function HeroCloud() {
  const morphRef = useRef<SVGAnimateElement>(null);

  const stackRef = useRef<SVGSVGElement>(null);
  const { playing } = useFramePlayback(stackRef);

  useEffect(() => {
    const morph = morphRef.current;
    if (!morph || !playing) {
      return;
    }
    morph.beginElement();
    return () => morph.endElement();
  }, [playing]);

  return (
    <svg
      ref={stackRef}
      viewBox="0 0 1216 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-visible motion-safe:[animation-delay:300ms] motion-safe:animate-hero-cloud-in"
    >
      <defs>
        <path id="hero-cloud-shape" d={CLOUD_SHAPES[0]}>
          <animate
            ref={morphRef}
            attributeName="d"
            values={MORPH_VALUES}
            keyTimes="0;0.333;0.667;1"
            calcMode="spline"
            keySplines={MORPH_EASE}
            dur="12s"
            begin="indefinite"
            repeatCount="indefinite"
          />
        </path>
        <clipPath id="hero-cloud-clip">
          <use href="#hero-cloud-shape" />
        </clipPath>
        <pattern id="hero-cloud-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.25" className="fill-paper-pink" />
        </pattern>
        <pattern id="hero-cloud-dots-edge" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="2.5" className="fill-paper-pink" />
        </pattern>
        {/* Where the art is drawn small, a coarser screen keeps the halftone visible. */}
        <pattern id="hero-cloud-dots-coarse" width="48" height="48" patternUnits="userSpaceOnUse">
          <circle cx="24" cy="24" r="13" className="fill-paper-pink" />
        </pattern>
        <pattern id="hero-cloud-dots-coarse-edge" width="48" height="48" patternUnits="userSpaceOnUse">
          <circle cx="24" cy="24" r="19" className="fill-paper-pink" />
        </pattern>
      </defs>
      <use href="#hero-cloud-shape" className="fill-paper" />
      <use href="#hero-cloud-shape" className="[fill:url(#hero-cloud-dots-coarse)] stage:[fill:url(#hero-cloud-dots)]" />
      <use
        href="#hero-cloud-shape"
        fill="none"
        clipPath="url(#hero-cloud-clip)"
        className="[stroke-width:120px] [stroke:url(#hero-cloud-dots-coarse-edge)] stage:[stroke-width:44px] stage:[stroke:url(#hero-cloud-dots-edge)]"
      />
    </svg>
  );
}
