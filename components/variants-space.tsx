import { Variant } from "@/types/variant";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { useState } from "react";
import { MediaInput } from "@/types/media-type";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import MultipleMediaInput from "./multiple-media-input";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { Trash } from "lucide-react";

export default function VariantsSpace(props: {
	variants: Variant[];
	setVariants: (variants: Variant[]) => void;
}) {
	return (
		<div className="flex justify-between  gap-8  w-full flex-row flex-wrap">
			{props.variants.map((variant, index) => {
				return <VariantCard key={index} variant={variant} variants={props.variants} setVariants={props.setVariants} />;
			})}
			{/* card with plus button */}
			<AddVariantForm
				variants={props.variants}
				setVariants={props.setVariants}
			/>
		</div>
	);
}

function VariantCard({ variant , variants , setVariants }: { variant: Variant; variants: Variant[]; setVariants: (variants: Variant[]) => void }) {
	return (
		<Card className="w-[300px] p-4 h-[250px] ">
            
			<div className="flex flex-col gap-2">
				<h3 className="text-lg font-semibold">{variant.name}</h3>
				<p className="text-sm text-muted-foreground">
					Price: ${variant.price.toFixed(2)}
				</p>
				<p className="text-sm text-muted-foreground">
					Prior Consultation Required:{" "}
					{variant.priorConsultationRequired ? "Yes" : "No"}
				</p>
				<div className="flex flex-wrap gap-2 mt-2">
					{variant.media.map((mediaItem, index) => (
						<div key={index} className="w-16 h-16 overflow-hidden rounded-lg">
							{mediaItem.type === "IMAGE" ? (
								<img
									src={mediaItem.url}
									alt={mediaItem.name}
									className="w-full h-full object-cover"
								/>
							) : mediaItem.type === "VIDEO" ? (
								<video
									src={mediaItem.url}
									className="w-full h-full object-cover"
									controls
								/>
							) : (
								<div className="flex items-center justify-center w-full h-full bg-gray-200">
									<span className="text-xs text-gray-500">
										{mediaItem.name}
									</span>
								</div>
							)}
						</div>
					))}
				</div>
			</div>

            <div className="flex justify-between mt-4">
                <DeleteVariantButton variant={variant} variants={variants} setVariants={setVariants} />
                <Button variant="outline" size="sm">
                    Edit
                </Button>
            </div>
		</Card>
	);
}

function AddVariantForm(props: {
	variants: Variant[];
	setVariants: (variants: Variant[]) => void;
}) {
	const [name, setName] = useState("");
	const [price, setPrice] = useState("0");
	const [priorConsultationRequired, setPriorConsultationRequired] =
		useState(false);
	const [media, setMedia] = useState<MediaInput[]>([]);
	const [isFormVisible, setIsFormVisible] = useState(false);

	function handleAddVariant() {
		const newVariant: Variant = {
			name: name,
			price: parseFloat(price),
			priorConsultationRequired: priorConsultationRequired,
			media: media,
		};

		const newVariants = [...props.variants, newVariant];
		props.setVariants(newVariants);
		setIsFormVisible(false);
	}

	return (
		<>
			<Card className="w-[300px] h-[250px] p-4 flex items-center justify-center cursor-pointer hover:bg-muted">
				<Button
					variant="outline"
					className="w-full h-full flex items-center justify-center gap-2"
					onClick={() => setIsFormVisible(true)}
				>
					<span className="text-lg">+</span>
					Add Variant
				</Button>
			</Card>

			<Dialog open={isFormVisible} onOpenChange={setIsFormVisible}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Add Variant</DialogTitle>
						<div className="flex flex-col gap-2 mt-4">
							<Label htmlFor="variant-name">Variant Name</Label>
							<Input
								id="variant-name"
								value={name}
								onChange={(e) => setName(e.target.value)}
							/>
						</div>
						<div className="flex flex-col gap-2 mt-4">
							<Label htmlFor="variant-price">Price</Label>
							<Input
								id="variant-price"
								type="number"
								value={price}
								onChange={(e) => setPrice(e.target.value)}
							/>
						</div>
						<div className="flex flex-col gap-2 mt-4">
							<Label htmlFor="variant-prior-consultation">
								Prior Consultation Required
							</Label>
							<Input
								id="variant-prior-consultation"
								type="checkbox"
								checked={priorConsultationRequired}
								onChange={(e) => setPriorConsultationRequired(e.target.checked)}
							/>
						</div>
						<MultipleMediaInput files={media} setFiles={setMedia} />
						<DialogFooter>
							<Button onClick={handleAddVariant}>Add Variant</Button>
							<Button>Cancel</Button>
						</DialogFooter>
					</DialogHeader>
				</DialogContent>
			</Dialog>
		</>
	);
}

function DeleteVariantButton({ variant, variants, setVariants }: { variant: Variant; variants: Variant[]; setVariants: (variants: Variant[]) => void }) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
	return (
		<AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
			<AlertDialogTrigger render={<Button variant="outline" />}>
				<Trash size={16} />
			</AlertDialogTrigger>
			<AlertDialogContent>
				<AlertDialogHeader>
				<AlertDialogTitle>Are you sure?</AlertDialogTitle>
				<AlertDialogDescription>
					This action cannot be undone. This will permanently delete your
					added variant from the list. Please be certain.
				</AlertDialogDescription>
			</AlertDialogHeader>
			<AlertDialogFooter>
				<AlertDialogCancel onClick={() => setIsDialogOpen(false)}>Cancel</AlertDialogCancel>
				<AlertDialogAction onClick={() => {
					const newVariants = variants.filter((v) => v !== variant);
					setVariants(newVariants);
                    setIsDialogOpen(false);
				}}>Continue</AlertDialogAction>
			</AlertDialogFooter>
		</AlertDialogContent>
	</AlertDialog>);
}
