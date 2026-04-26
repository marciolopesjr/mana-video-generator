import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

const BLUE = "#003366";
const YELLOW = "#FFD700";

export const RoiChart: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps, width, height } = useVideoConfig();

	const chartWidth = width * 0.8;
	const chartHeight = height * 0.4;
	
	const years = [1, 2, 3, 4, 5, 10, 15, 20, 25];
	const data = years.map((y) => ({
		year: y,
		value: y >= 4 ? 22000 + (y - 4) * 5500 : (y / 4) * 22000,
	}));

	const maxVal = 22000 + (25 - 4) * 5500;

	return (
		<AbsoluteFill className="justify-center items-center">
			<div style={{ width: chartWidth, height: chartHeight, position: 'relative' }}>
				{/* Axes */}
				<div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, backgroundColor: 'white' }} />
				<div style={{ position: 'absolute', bottom: 0, left: 0, top: 0, width: 4, backgroundColor: 'white' }} />

				{/* Bars */}
				<div className="flex items-end justify-between h-full px-4">
					{data.map((d, i) => {
						const barHeight = (d.value / maxVal) * chartHeight;
						const entry = spring({
							frame: frame - (i * 3),
							fps,
							config: { damping: 12 }
						});

						return (
							<div key={d.year} className="flex flex-col items-center gap-2">
								<div 
									style={{
										width: 60,
										height: barHeight * entry,
										backgroundColor: d.year >= 4 ? YELLOW : 'white',
										borderRadius: '10px 10px 0 0',
										boxShadow: d.year >= 4 ? `0 0 20px ${YELLOW}44` : 'none',
										position: 'relative'
									}}
								>
									{d.year === 4 && (
										<div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs px-2 py-1 rounded">
											PAYBACK!
										</div>
									)}
								</div>
								<span className="text-white text-xl font-bold">{d.year}a</span>
							</div>
						);
					})}
				</div>

				{/* Labels */}
				<div className="absolute -left-20 top-0 h-full flex flex-col justify-between text-white/50 text-xl font-medium">
					<span>R$ 130k</span>
					<span>R$ 60k</span>
					<span>R$ 0</span>
				</div>
			</div>
			
			<div className="mt-20 text-center">
				<h3 className="text-white text-4xl font-light">ECONOMIA ACUMULADA EM 25 ANOS</h3>
				<h2 className="text-8xl font-black" style={{ color: YELLOW }}>
					R$ {Math.round(interpolate(frame, [0, 150], [0, 137500], { extrapolateRight: 'clamp' })).toLocaleString('pt-BR')}
				</h2>
			</div>
		</AbsoluteFill>
	);
};
