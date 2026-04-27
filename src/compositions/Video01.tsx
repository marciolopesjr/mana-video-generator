import { AbsoluteFill, Video, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, Audio } from 'remotion';
import React from 'react';
import { loadFont } from "@remotion/google-fonts/Outfit";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";

const { fontFamily } = loadFont();

const BLUE = "#003366";
const YELLOW = "#FFD700";

const TRANSITION_DURATION = 15;

export const Video01: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	return (
		<AbsoluteFill style={{ backgroundColor: 'black', fontFamily }}>
			
			<TransitionSeries>
				{/* SCENE 1: ACTOR (0-8s) */}
				<TransitionSeries.Sequence durationInFrames={fps * 8}>
					<Scene1 />
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition
					presentation={slide({ direction: 'from-right' })}
					timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
				/>

				{/* SCENE 2: PLUG + INVOICE (8-15s) */}
				<TransitionSeries.Sequence durationInFrames={fps * 7}>
					<Scene2 />
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition
					presentation={fade()}
					timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
				/>

				{/* SCENE 3: ZOOM + SUN (15-25s) */}
				<TransitionSeries.Sequence durationInFrames={fps * 10}>
					<Scene3 />
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition
					presentation={slide({ direction: 'from-bottom' })}
					timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
				/>

				{/* SCENE 4: KINETIC CTA TEXT (25-28s) */}
				<TransitionSeries.Sequence durationInFrames={fps * 3}>
					<SceneKineticCTA />
				</TransitionSeries.Sequence>

				{/* SCENE 5: FINAL CTA SLIDE UP (28-35s+) */}
				<TransitionSeries.Sequence durationInFrames={fps * 8}>
					<SceneFinalCTA />
				</TransitionSeries.Sequence>
			</TransitionSeries>

			{/* AUDIO: Simplified audio logic to avoid FFmpeg filter limits */}
			<Sequence durationInFrames={Math.floor(fps * 7.5)}>
				<Audio src={staticFile('videos/paga_conta_de_luz.mp4')} />
			</Sequence>
			<Sequence from={Math.floor(fps * 7.5)}>
				<Audio 
					src={staticFile('videos/paga_conta_de_luz.mp4')} 
					startFrom={Math.floor(fps * 7.5)} 
					volume={0.1} 
				/>
			</Sequence>
		</AbsoluteFill>
	);
};

const Scene1: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const entry = spring({ frame, fps });
	return (
		<AbsoluteFill>
			<Video src={staticFile('videos/paga_conta_de_luz.mp4')} className="w-full h-full object-cover" />
			<AbsoluteFill className="justify-center items-center px-10 pt-80">
				<div className="p-8 rounded-3xl" style={{
					background: `linear-gradient(135deg, ${BLUE}dd, #001a35dd)`,
					backdropFilter: 'blur(10px)',
					transform: `translateY(${(1 - entry) * 50}px)`,
					opacity: entry,
					border: '2px solid rgba(255,255,255,0.1)'
				}}>
					<h2 className="text-white text-5xl font-black text-center leading-tight">
						VOCÊ TEM CARRO ELÉTRICO E AINDA <span style={{ color: YELLOW }}>PAGA CONTA DE LUZ?</span>
					</h2>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const Scene2: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const entry = spring({ frame, fps });
	const pulse = interpolate(Math.sin(frame / 10), [-1, 1], [0.98, 1.02]);
	return (
		<AbsoluteFill>
			<Video src={staticFile('videos/Fotografia_cinematogr_fica_fotorrealista_em_macro_de_um_plug_de_carregamento_conectado_a_um_carro_el_seed2396661568.mp4')} className="w-full h-full object-cover" />
			<AbsoluteFill className="justify-center items-center">
				<div className="p-4 bg-white rounded-[40px] shadow-2xl relative" style={{ 
					width: '75%', transform: `scale(${entry * pulse}) rotate(-2deg)`, opacity: entry
				}}>
					<img src={staticFile('imagens/conta_de_energia_eletrica_alta.jpg')} className="rounded-[30px]" />
					<div className="absolute -top-12 -right-6 bg-red-600 px-6 py-3 rounded-xl shadow-lg transform rotate-3">
						<span className="text-white text-2xl font-black uppercase italic">DINHEIRO JOGADO FORA!</span>
					</div>
					<div className="absolute -bottom-8 -left-8 px-8 py-4 rounded-2xl shadow-xl" style={{ backgroundColor: YELLOW, color: BLUE, fontSize: 60, fontWeight: 900 }}>
						R$ 400,00
					</div>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const Scene3: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const zoom = interpolate(frame, [0, fps * 10], [1, 1.8], { extrapolateRight: 'clamp' });
	return (
		<AbsoluteFill className="overflow-hidden">
			<img src={staticFile('imagens/conta_de_energia_eletrica_alta.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, filter: 'brightness(0.4)' }} />
			<AbsoluteFill className="justify-center items-center px-12 text-center">
				<div style={{ transform: `scale(${spring({ frame, fps })})` }}>
					<h3 className="text-white text-5xl font-light mb-6">ENQUANTO ISSO...</h3>
					<h2 className="text-white text-7xl font-black leading-tight">O SOL BATE NO SEU TELHADO <span style={{ color: YELLOW }}>DE GRAÇA.</span></h2>
					<div className="flex justify-center gap-4 mt-8">
						{['TODO.', 'SANTO.', 'DIA.'].map((word, i) => (
							<span key={word} className="text-white text-5xl font-black" style={{ opacity: spring({ frame: frame - 30 - (i * 10), fps }), transform: `translateY(${spring({ frame: frame - 30 - (i * 10), fps }) * -20 + 20}px)` }}>{word}</span>
						))}
					</div>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const SceneKineticCTA: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	return (
		<AbsoluteFill style={{ 
			background: `radial-gradient(circle, #004a95 0%, ${BLUE} 100%)` 
		}} className="justify-center items-center">
			
			{/* Subtle background particles/elements could go here */}
			<AbsoluteFill style={{ opacity: 0.1 }}>
				<div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] border-[40px] border-white/10 rounded-full" />
			</AbsoluteFill>

			<div className="text-center">
				{['FAÇA', 'SEU', 'ORÇAMENTO', 'AGORA!'].map((word, i) => {
					const wordEntry = spring({ 
						frame: frame - (i * 4), 
						fps, 
						config: { damping: 14, stiffness: 120 } 
					});
					
					return (
						<div key={i} style={{ 
							transform: `translateY(${(1 - wordEntry) * 40}px) scale(${interpolate(wordEntry, [0, 1], [0.8, 1])})`,
							opacity: wordEntry,
							marginBottom: -10
						}}>
							<span style={{ 
								fontSize: i === 2 ? 120 : 100, 
								fontWeight: 900, 
								color: i === 2 ? YELLOW : 'white',
								lineHeight: 0.9,
								letterSpacing: '-0.05em',
								textShadow: i === 2 ? '0 0 30px rgba(255,215,0,0.3)' : 'none',
								display: 'block'
							}}>
								{word}
							</span>
						</div>
					);
				})}
			</div>
			
			{/* Vignette overlay */}
			<AbsoluteFill style={{ 
				boxShadow: 'inset 0 0 200px rgba(0,0,0,0.5)',
				pointerEvents: 'none'
			}} />
		</AbsoluteFill>
	);
};

const SceneFinalCTA: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	const contentSlideUp = spring({ frame, fps, config: { stiffness: 60 } });
	
	return (
		<AbsoluteFill>
			<Video src={staticFile('videos/Vídeo_de_Telhado_com_Painéis_Solares.mp4')} className="w-full h-full object-cover" />
			{/* Darker, more robust overlay for legibility */}
			<AbsoluteFill style={{ background: `linear-gradient(to top, ${BLUE}ee 0%, ${BLUE}aa 100%)`, backdropFilter: 'brightness(0.7)' }} />
			
			<AbsoluteFill 
				className="flex flex-col justify-center items-center px-10 gap-20"
				style={{ transform: `translateY(${(1 - contentSlideUp) * 1000}px)` }}
			>
				{/* Logo Section */}
				<div className="flex flex-col items-center gap-4">
					<div className="w-48 h-48 bg-white rounded-full p-4 shadow-2xl flex items-center justify-center overflow-hidden">
						<img src={staticFile('imagens/logo.png')} className="w-full h-auto" style={{ borderRadius: '50%' }} />
					</div>
					<h1 className="text-white text-4xl font-black tracking-[0.2em] uppercase">Maná Energia</h1>
				</div>

				{/* Value Prop */}
				<div className="text-center bg-black/20 p-8 rounded-3xl backdrop-blur-md border border-white/10">
					<h2 className="text-white text-7xl font-black italic tracking-tighter leading-none mb-4">
						<span style={{ color: YELLOW }}>95%</span> DE REDUÇÃO
					</h2>
					<p className="text-white text-3xl font-bold tracking-widest uppercase opacity-90">NA SUA CONTA DE LUZ</p>
				</div>

				{/* CTA Button - Higher Position */}
				<div className="w-full flex flex-col items-center gap-4">
					<div style={{ opacity: interpolate(Math.sin(frame / 5), [-1, 1], [0.4, 1]) }}>
						<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke={YELLOW} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
							<path d="M18 15l-6-6-6 6"/>
						</svg>
					</div>
					
					<div className="w-full relative overflow-hidden py-12 rounded-[60px] shadow-[0_30px_80px_rgba(0,0,0,0.5)] border-4" style={{
						background: `linear-gradient(45deg, ${BLUE}, #0056b3)`,
						borderColor: YELLOW,
						transform: `scale(${interpolate(Math.sin(frame / 10), [-1, 1], [0.98, 1.02])})`
					}}>
						<div className="absolute top-0 bottom-0 w-48 bg-white/20" style={{
							transform: `skewX(-25deg) translateX(${interpolate(frame % 90, [0, 40], [-300, 1500], { extrapolateRight: 'clamp' })}px)`,
						}} />
						<h3 className="text-white text-6xl font-black text-center relative z-10 tracking-tight">FAÇA SEU ORÇAMENTO</h3>
					</div>
					
					<p className="text-white/60 text-2xl font-medium mt-4">Clique no link da bio ou saiba mais</p>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
