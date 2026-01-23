import { useModalStore } from "@/store/modalStore";
import { useMoodStore } from "@/store/moodStore";
import { Pressable, Text, View } from "react-native";
import moods from "../../../mocks/moods.json";

function MoodStep() {
	const { closeModal } = useModalStore();
	const { selectedCategory, selectedMood, setSelectedMood } = useMoodStore();

	// brak kategorii → nic nie renderuj
	if (!selectedCategory) return null;

	const category = moods.moods.find((m) => m.id === selectedCategory);

	if (!category) return null;

	return (
		<View className="bg-background p-6">
			<View className="flex-row flex-wrap justify-between">
				{category.items.map((item) => {
					const isActive = selectedMood === item;

					return (
						<Pressable
							key={item}
							onPress={() => setSelectedMood(item)}
							className={`
                w-[48%]
                mb-4
                px-4 py-4
                rounded-xl
                border
                ${isActive ? "border-accent bg-primary/10" : "border-primary/30"}
              `}
							style={{
								shadowColor: isActive ? "#CA8A04" : "#C2410C",
								shadowOpacity: isActive ? 0.5 : 0.25,
								shadowRadius: isActive ? 12 : 8,
								shadowOffset: { width: 0, height: 0 },
								elevation: isActive ? 5 : 3,
							}}
						>
							<Text
								className={`
                  text-base font-semibold tracking-widest
                  ${isActive ? "text-accent" : "text-text"}
                `}
							>
								{item.toUpperCase()}
							</Text>
						</Pressable>
					);
				})}
			</View>

			{/* Footer */}
			{selectedMood && (
				<Pressable
					onPress={closeModal}
					className="mt-6 py-4 rounded-xl bg-accent"
				>
					<Text className="text-background text-center font-semibold">
						Confirm mood
					</Text>
				</Pressable>
			)}
		</View>
	);
}

export default MoodStep;
