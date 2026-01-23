import { useMoodStore } from "@/store/moodStore";
import { Pressable, Text, View } from "react-native";
import moods from "../../../mocks/moods.json";

function CategoryMoodStep() {
	const { setMoodCategory } = useMoodStore();
	return (
		<View className="bg-background p-6">
			<View className="flex-row flex-wrap justify-between">
				{moods.moods.map((mood, index) => {
					const moodUppercase = mood.id.toUpperCase();
					const isEven = index % 2 === 0;

					return (
						<Pressable
							key={mood.id}
							onPress={() => setMoodCategory(mood.id)}
							className="
                  w-[48%]
                  mb-4
                  px-4 py-4
                  rounded-xl
                  bg-background
                  border
                  border-primary/30
                "
							style={{
								shadowColor: isEven ? "#C2410C" : "#92400E",
								shadowOpacity: 0.3,
								shadowRadius: 8,
								shadowOffset: { width: 0, height: 0 },
								elevation: 3,
							}}
						>
							<Text className="text-text text-base font-semibold tracking-widest">
								{moodUppercase}
							</Text>

							<Text className="text-primary text-xs mt-1">
								{mood.items.length} moods
							</Text>
						</Pressable>
					);
				})}
			</View>
		</View>
	);
}
export default CategoryMoodStep;
