import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

const REVIEWS = [
	{
		name: "Daiane Menisck",
		text: "O trabalho deles foi excelente, estamos muito feliz com o serviço deles está atendendo nossas expectativas, sao confiáveis recomendo muito.",
		stars: 5,
	},
	{
		name: "volmir bueno",
		text: "Recomendo cumpriram prazo, muito atenciosos serviço profissional superou as expectativas, muito bom.",
		stars: 5,
	},
	{
		name: "Batista 65",
		text: "Atendimento excelente e tudo dentro do prazo combinado, serviço ficou impecável. Atendimento pós venda perfeito.",
		stars: 5,
	},
	{
		name: "aline coelho",
		text: "Excelência no atendimento; profissionais capacitados e atenciosos!!! Super indico",
		stars: 5,
	}
];

export const GoogleReviewsScroll: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps, height } = useVideoConfig();

	// Slow continuous scroll - increased distance because cards are huge
	const scroll = interpolate(frame, [0, fps * 20], [0, -3000]);

	return (
		<AbsoluteFill className="overflow-hidden">
			<div style={{ transform: `translateY(${scroll}px)` }} className="flex flex-col gap-16 p-10">
				{[...REVIEWS, ...REVIEWS, ...REVIEWS, ...REVIEWS].map((rev, i) => (
					<div 
						key={i} 
						className="bg-white/15 backdrop-blur-3xl p-16 rounded-[60px] border-2 border-white/30 shadow-[0_40px_100px_rgba(0,0,0,0.5)]"
						style={{ width: '100%' }}
					>
						<div className="flex items-center gap-10 mb-10">
							<div className="w-28 h-28 bg-blue-600 rounded-full flex items-center justify-center text-white font-black text-6xl shadow-2xl border-4 border-white/20">
								{rev.name[0].toUpperCase()}
							</div>
							<div>
								<h4 className="text-white text-5xl font-black tracking-tight">{rev.name}</h4>
								<div className="flex text-yellow-400 text-5xl mt-2 tracking-[0.2em]">
									{"★★★★★"}
								</div>
							</div>
						</div>
						<p className="text-white text-5xl font-extrabold leading-[1.2] tracking-tight">
							"{rev.text}"
						</p>
					</div>
				))}
			</div>
		</AbsoluteFill>
	);
};
