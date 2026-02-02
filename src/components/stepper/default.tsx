import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperNav,
  StepperPanel,
  StepperSeparator,
  StepperTrigger,
} from '@/components/ui/stepper';

export type ActionTimeStamps = Readonly<Record<number, string>>

type Props = { actionTimestamps: ActionTimeStamps }

const steps = {
  7: "On the left sidebar, select People",
  14: "Under directory option, select Go to Groups",
  24: "On the left corner select New group",
  29: "Fill out your new group information",
  36: "Select Create"
}

export default function VideoStepper({ actionTimestamps }: Props) {
  return (
    <Stepper defaultValue={1} className="space-y-8 pt-6">
      <StepperNav className='flex justify-center'>
        {Object.entries(steps).map(([time, content], index) => (
          <StepperItem key={index} step={index + 1}>
            <StepperTrigger>
              <StepperIndicator>{index + 1}</StepperIndicator>
            </StepperTrigger>
            {Object.keys(steps).length > index + 1 && <StepperSeparator className="h-px w-[50px] group-data-[state=completed]/step:bg-primary" />}
          </StepperItem>
        ))}
      </StepperNav>

      <StepperPanel className="text-sm">
        {Object.entries(steps).map(([time, content], index) => (
          <StepperContent key={index} value={index + 1} className="flex items-center justify-center">
            {content}
          </StepperContent>
        ))}
      </StepperPanel>
    </Stepper>
  );
}
