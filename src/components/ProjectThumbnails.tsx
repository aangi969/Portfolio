import type { ReactNode } from 'react';

type VisualProps = { title: string; background: string; children: ReactNode };

function Visual({title, background, children}: VisualProps) {
  return <svg role="img" aria-label={title} viewBox="0 0 640 416" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="640" height="416" fill={background} />
    {children}
  </svg>;
}

function Text({x,y,children,size=13,fill='#24364D',weight=500,anchor='start'}:{x:number;y:number;children:ReactNode;size?:number;fill?:string;weight?:number;anchor?:'start'|'middle'|'end'}) {
  return <text x={x} y={y} fill={fill} fontFamily="Arial, Helvetica, sans-serif" fontSize={size} fontWeight={weight} textAnchor={anchor}>{children}</text>;
}

function Bars({x,y,width=100,color='#DCE5EB'}:{x:number;y:number;width?:number;color?:string}) {
  return <g><rect x={x} y={y} width={width} height="6" rx="3" fill={color}/><rect x={x} y={y+13} width={width*.72} height="5" rx="2.5" fill={color}/></g>;
}

function Window({x=48,y=44,w=544,h=328,children}:{x?:number;y?:number;w?:number;h?:number;children:ReactNode}) {
  return <g transform={`translate(${x} ${y})`}>
    <rect x="0" y="8" width={w} height={h} rx="14" fill="#15283C" opacity=".12" />
    <rect width={w} height={h} rx="14" fill="#FFFFFF" stroke="#182B43" strokeOpacity=".10" />
    <rect width={w} height="35" rx="14" fill="#F6F8FA" /><rect y="21" width={w} height="14" fill="#F6F8FA" />
    {[17,28,39].map((v,i)=><circle key={v} cx={v} cy="18" r="3.2" fill={['#AABBC8','#BDD2D3','#D4B4C4'][i]}/>)}
    <rect x={w*.35} y="13" width={w*.3} height="10" rx="5" fill="#E4E9ED"/>
    {children}
  </g>;
}

function Phone({x,y,w=156,h=306,children}:{x:number;y:number;w?:number;h?:number;children:ReactNode}) {
  return <g transform={`translate(${x} ${y})`}>
    <rect x="0" y="7" width={w} height={h} rx="26" fill="#16283F" opacity=".12"/>
    <rect width={w} height={h} rx="26" fill="#1A2C43"/>
    <rect x="5" y="5" width={w-10} height={h-10} rx="22" fill="#FFF"/>
    <rect x={w/2-22} y="10" width="44" height="6" rx="3" fill="#1A2C43"/>
    {children}
    <rect x={w/2-23} y={h-13} width="46" height="4" rx="2" fill="#24364D" opacity=".55"/>
  </g>;
}

export function ProjectThumbnail({ slug }: {slug:string}) {
  switch(slug) {
    case 'scholarflex':
      return <Visual title="ScholarFlex student dashboard illustration" background="#CDE2E3">
        <circle cx="572" cy="27" r="95" fill="#E4F1EA"/><circle cx="64" cy="387" r="102" fill="#BBD1DA"/>
        <Window x={36} y={44} w={568} h={328}>
          <rect y="35" width="127" height="292" rx="0" fill="#233E58"/>
          <Text x={18} y={64} size={15} fill="#FFFFFF" weight={700}>ScholarFlex</Text>
          {['Overview','Playlists','Internship','Documents','Analytics'].map((v,i)=><g key={v}><rect x="11" y={82+i*28} width="105" height="24" rx="5" fill={i===0?'#42677A':'#233E58'}/><circle cx="21" cy={94+i*28} r="3" fill={i===0?'#9DDDCB':'#7D9BB1'}/><Text x={30} y={98+i*28} size={10} fill="#F3F6F8">{v}</Text></g>)}
          <rect x="127" y="35" width="441" height="292" fill="#F2F6F6"/>
          <Text x={148} y={65} size={11} fill="#63817F">STUDENT WORKSPACE</Text><Text x={148} y={92} size={23} weight={700}>Learning overview</Text>
          <rect x="148" y="108" width="397" height="83" rx="9" fill="#DBEFE7"/>
          <Text x={164} y={130} size={11} fill="#436D62">CONTINUE LEARNING</Text><Text x={164} y={152} size={17} weight={700}>Your learning journey</Text><rect x="164" y="167" width="180" height="6" rx="3" fill="#B4D0C9"/><rect x="164" y="167" width="122" height="6" rx="3" fill="#2F7967"/>
          <circle cx="505" cy="149" r="28" fill="#B6DECE"/><path d="M491 149l9 9 17-20" stroke="#2F7967" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
          {['Video playlists','Internship','NOC letter'].map((v,i)=><g key={v}><rect x={148+i*134} y="205" width="126" height="101" rx="9" fill="#FFF"/><rect x={161+i*134} y="218" width="30" height="28" rx="6" fill={['#D8E7F0','#DAEFE8','#EDE1DF'][i]}/><Text x={161+i*134} y={264} size={11} weight={700}>{v}</Text><Bars x={161+i*134} y={276} width={85}/></g>)}
        </Window>
        <rect x="453" y="347" width="144" height="35" rx="17.5" fill="#203D58"/><Text x={525} y={369} size={12} fill="#FFFFFF" anchor="middle" weight={700}>Student platform ↗</Text>
      </Visual>;
    case 'vezgo':
      return <Visual title="VezGo mobile insurance and pricing flow illustration" background="#F3DDE7">
        <circle cx="320" cy="208" r="172" fill="#FAECF0"/><path d="M100 75h440M100 341h440" stroke="#B67D91" opacity=".25" strokeDasharray="4 6"/>
        <Phone x={145} y={50} w={158} h={315}>
          <Text x={18} y={43} size={14} weight={700} fill="#A83156">VezGo</Text>
          <Text x={18} y={66} size={10} fill="#6E6172">RIDER SERVICES</Text>
          <rect x="16" y="79" width="126" height="86" rx="10" fill="#A83156"/><Text x={26} y={101} size={11} fill="#FFF">Rider insurance</Text><Text x={26} y={120} size={10} fill="#F8E1E9">Protect every ride</Text><rect x="26" y="136" width="72" height="16" rx="8" fill="#FFF"/><Text x={62} y={147} size={9} fill="#A83156" weight={700} anchor="middle">View plans</Text>
          {['Your coverage','Claim support'].map((v,i)=><g key={v}><rect x="16" y={178+i*40} width="126" height="34" rx="7" fill="#F5EEF0"/><Text x={26} y={199+i*40} size={10}>{v}</Text></g>)}
          <rect x="16" y="271" width="126" height="23" rx="7" fill="#A83156"/><Text x={79} y={286} size={10} fill="#FFF" anchor="middle">Continue</Text>
        </Phone>
        <Phone x={335} y={30} w={158} h={315}>
          <Text x={18} y={44} size={14} weight={700} fill="#A83156">Packing price</Text><Text x={18} y={62} size={9} fill="#766776">SET YOUR CHARGES</Text>
          {['Single meal','Multiple meals','Packaging details'].map((v,i)=><g key={v}><rect x="16" y={76+i*55} width="126" height="47" rx="8" fill="#F8F3F5" stroke="#EAD5DF"/><Text x={27} y={94+i*55} size={10} weight={700}>{v}</Text><Bars x={27} y={104+i*55} width={71} color="#E7CDD9"/></g>)}
          <rect x="16" y="251" width="126" height="28" rx="8" fill="#A83156"/><Text x={79} y={269} size={10} fill="#FFF" weight={700} anchor="middle">Save changes</Text>
        </Phone>
        <rect x="26" y="28" width="92" height="28" rx="14" fill="#FFFFFF"/><Text x={72} y={46} size={11} fill="#A83156" anchor="middle" weight={700}>Mobile UX</Text>
      </Visual>;
    case 'product':
      return <Visual title="Role-based project management and Kanban illustration" background="#DDD9EF">
        <circle cx="570" cy="365" r="108" fill="#CFC9E8"/>
        <Window x={32} y={49} w={576} h={318}>
          <rect x="0" y="35" width="116" height="282" fill="#362F55"/>
          <Text x={14} y={62} size={13} fill="#FFF" weight={700}>Workspace</Text>
          {['Overview','Projects','Tasks','Worklog','Reports'].map((v,i)=><g key={v}><rect x="12" y={80+i*30} width="92" height="24" rx="5" fill={i===2?'#615483':'#362F55'}/><Text x={23} y={96+i*30} size={10} fill="#F5F1FF">{v}</Text></g>)}
          <rect x="116" y="35" width="460" height="282" fill="#F7F6FA"/>
          <Text x={137} y={66} size={11} fill="#837798">PROJECTS / DESIGN TEAM</Text><Text x={137} y={94} size={22} weight={700}>Task board</Text>
          {['To do','In progress','Review'].map((v,i)=><g key={v}><rect x={137+i*143} y="113" width="135" height="188" rx="9" fill="#EEEBF5"/><Text x={147+i*143} y={132} size={12} weight={700} fill="#564776">{v}</Text>
            {[0,1,2].map(j=><g key={j}><rect x={147+i*143} y={142+j*48} width="115" height="40" rx="6" fill="#FFF"/><rect x={153+i*143} y={149+j*48} width={28+7*j} height="8" rx="4" fill={['#DFCDEB','#D4E8E5','#F1DDE6'][i]}/><Bars x={153+i*143} y={162+j*48} width={90-j*12}/></g>)}</g>)}
        </Window>
        <rect x="438" y="26" width="140" height="33" rx="16" fill="#46366A"/><Text x={508} y={47} size={12} fill="#FFF" weight={700} anchor="middle">Admin · Team · User</Text>
      </Visual>;
    case 'vezgo-admin':
      return <Visual title="VezGo administrator dashboard illustration" background="#CFDAE6">
        <Window x={28} y={54} w={476} h={300}>
          <rect y="35" width="110" height="264" fill="#263B5B"/>
          <Text x={14} y={64} size={14} fill="#FFF" weight={700}>VezGo Admin</Text>
          {['Dashboard','Orders','Users','Settings'].map((v,i)=><Text key={v} x={16} y={96+i*32} size={11} fill="#E4EBF6">{v}</Text>)}
          <rect x="110" y="35" width="366" height="264" fill="#F3F6FA"/><Text x={128} y={68} size={20} weight={700}>Operations</Text>
          {['Orders','Users','Status'].map((v,i)=><g key={v}><rect x={128+i*109} y="86" width="100" height="55" rx="7" fill="#FFF"/><Text x={137+i*109} y={108} size={10}>{v}</Text><rect x={137+i*109} y="119" width="57" height="7" rx="3" fill={['#C9D9EB','#BCE1D8','#DED3EF'][i]}/></g>)}
          <rect x="128" y="157" width="314" height="124" rx="9" fill="#FFF"/><Text x={143} y={178} size={11} weight={700}>Activity overview</Text>
          {[0,1,2,3,4,5,6].map((v)=><rect key={v} x={153+35*v} y={254-(18+((v*29)%51))} width="20" height={18+((v*29)%51)} rx="4" fill={v===5?'#466A98':'#C8D8E9'}/>)}
        </Window>
        <Phone x={459} y={94} w={141} h={282}><Text x={17} y={44} size={13} weight={700}>Super admin</Text>{['Overview','Orders','Users','Settings'].map((v,i)=><g key={v}><rect x="15" y={58+i*44} width="111" height="35" rx="7" fill="#EDF2F8"/><Text x={24} y={79+i*44} size={10}>{v}</Text></g>)}<rect x="15" y="242" width="111" height="22" rx="8" fill="#263B5B"/><Text x={70} y={256} size={9} fill="#FFF" anchor="middle">Manage</Text></Phone>
      </Visual>;
    case 'exotic':
      return <Visual title="Exotic agency website and navigation illustration" background="#E8DBCE">
        <Window x={50} y={44} w={540} h={326}>
          <rect x="0" y="35" width="540" height="291" fill="#F8F4EC"/><Text x={24} y={60} size={13} weight={700}>EXOTIC</Text><Text x={512} y={60} size={10} anchor="end">Services     Work     About</Text>
          <rect x="24" y="78" width="492" height="126" rx="11" fill="#233E58"/>
          <Text x={43} y={108} size={10} fill="#B8DAD7">DIGITAL MARKETING</Text><Text x={43} y={142} size={26} fill="#FFF" weight={700}>Digital ideas.</Text><Text x={43} y={171} size={26} fill="#FFF" weight={700}>Real impact.</Text>
          <circle cx="450" cy="142" r="42" fill="#87C5C7"/><circle cx="450" cy="142" r="20" fill="#253F5A"/>
          {['Strategy','Brand','Growth'].map((v,i)=><g key={v}><rect x={24+i*166} y="219" width="156" height="86" rx="8" fill={['#EED7C8','#D6E5DE','#E3DEEF'][i]}/><Text x={38+i*166} y={244} size={14} weight={700}>{v}</Text><Bars x={38+i*166} y={258} width={104} color="#8BA3AE"/></g>)}
        </Window>
      </Visual>;
    case 'exostock':
      return <Visual title="ExoStock website redesign illustration" background="#D8E0E3">
        <Window x={39} y={44} w={562} h={328}><rect y="35" width="562" height="292" fill="#F5F6F6"/>
          <Text x={20} y={62} size={14} weight={700}>ExoStock</Text><Text x={540} y={62} size={10} anchor="end">Home     Explore     About</Text>
          <rect x="20" y="78" width="522" height="129" rx="12" fill="#283E52"/>
          <Text x={38} y={106} size={10} fill="#A9CDD0">WEBSITE REDESIGN</Text><Text x={38} y={142} size={28} fill="#FFF" weight={700}>Explore with clarity.</Text><Bars x={39} y={158} width={159} color="#99ADB8"/>
          <rect x="424" y="96" width="91" height="92" rx="10" fill="#456678"/><path d="M434 169L455 146l17 7 24-31 10 7" stroke="#A1DFCA" strokeWidth="3" fill="none" strokeLinecap="round"/>
          {['Overview','Collections','Details'].map((v,i)=><g key={v}><rect x={20+i*177} y="222" width="167" height="86" rx="8" fill="#FFF" stroke="#DCE3E5"/><Text x={33+i*177} y={247} size={13} weight={700}>{v}</Text><Bars x={33+i*177} y={262} width={115}/></g>)}
        </Window>
      </Visual>;
    case 'branding':
      return <Visual title="Typography and colour studies for brand identity" background="#E8DBE2">
        {[
          {name:'VezGo',label:'01 / Brand study',x:48,y:55,fill:'#A83156',ink:'#FFFFFF'},
          {name:'Nirvani',label:'02 / Wordmark',x:330,y:55,fill:'#253C51',ink:'#FFFFFF'},
          {name:'EloraDesigns',label:'03 / Identity',x:48,y:229,fill:'#FAF5EF',ink:'#5C3E54'},
          {name:'Colour system',label:'04 / Palette',x:330,y:229,fill:'#D6DFD8',ink:'#253C51'},
        ].map(v=><g key={v.name}><rect x={v.x} y={v.y} width="262" height="154" rx="12" fill={v.fill}/><Text x={v.x+16} y={v.y+24} size={10} fill={v.ink}>{v.label}</Text><text x={v.x+131} y={v.y+86} textAnchor="middle" fontFamily="Georgia,serif" fontSize="28" fill={v.ink}>{v.name}</text>{v.name==='Colour system'&&['#2B4D7D','#84CFD1','#924E87','#D28FAF'].map((c,i)=><circle key={c} cx={v.x+94+i*25} cy={v.y+113} r="10" fill={c}/>)}</g>)}
      </Visual>;
    case 'arunika':
      return <Visual title="Arunika Studio identity and monogram illustration" background="#DCD1E3">
        <rect x="44" y="38" width="552" height="340" rx="16" fill="#25354E"/>
        <circle cx="320" cy="190" r="99" stroke="#D28FAF" strokeOpacity=".5" strokeDasharray="4 5"/>
        <circle cx="320" cy="190" r="74" stroke="#84CFD1" strokeOpacity=".45"/>
        <path d="M160 190h320M320 55v270" stroke="#AAB8CB" strokeOpacity=".20"/>
        <text x="285" y="219" fontFamily="Georgia,serif" fontSize="93" fill="#FFFFFF">A</text><text x="332" y="231" fontFamily="Georgia,serif" fontSize="93" fill="#D28FAF">S</text>
        <path d="M252 208Q300 233 320 204Q345 178 384 211" stroke="#84CFD1" strokeWidth="3" strokeLinecap="round"/>
        <Text x={320} y={282} size={15} anchor="middle" fill="#FFF">A R U N I K A   S T U D I O</Text><Text x={320} y={307} size={11} anchor="middle" fill="#84CFD1">IDENTITY SYSTEM</Text>
      </Visual>;
    default:
      return <Visual title="Project illustration" background="#DDE9E7"><rect x="80" y="80" width="480" height="256" rx="20" fill="#FFFFFF"/><Text x={320} y={216} size={22} anchor="middle">Design project</Text></Visual>;
  }
}
