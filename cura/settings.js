// Extracted and reformatted from UltiMaker Cura fdmprinter.def.json. LGPL-3.0. See LICENSE.txt.
const curaFields=[
 [
  "Machine",
  "Build volume fan number",
  "The number of the fan that cools the build volume. If this is set to 0, it's means that there is no build volume fan",
  "build_volume_fan_nr",
  "",
  []
 ],
 [
  "Machine",
  "Machine Type",
  "The name of your 3D printer model.",
  "machine_name",
  "",
  []
 ],
 [
  "Machine",
  "Show Machine Variants",
  "Whether to show the different variants of this machine, which are described in separate json files.",
  "machine_show_variants",
  "",
  []
 ],
 [
  "Machine",
  "Start G-code",
  "G-code commands to be executed at the very start - separated by \\n.",
  "machine_start_gcode",
  "",
  []
 ],
 [
  "Machine",
  "End G-code",
  "G-code commands to be executed at the very end - separated by \\n.",
  "machine_end_gcode",
  "",
  []
 ],
 [
  "Machine",
  "Material GUID",
  "GUID of the material. This is set automatically.",
  "material_guid",
  "",
  []
 ],
 [
  "Machine",
  "Material Type",
  "The type of material used.",
  "material_type",
  "",
  []
 ],
 [
  "Machine",
  "Material Brand",
  "The brand of material used.",
  "material_brand",
  "",
  []
 ],
 [
  "Machine",
  "Diameter",
  "Adjusts the diameter of the filament used. Match this value with the diameter of the used filament.",
  "material_diameter",
  "mm",
  []
 ],
 [
  "Machine",
  "Wait for Build Plate Heatup",
  "Whether to insert a command to wait until the build plate temperature is reached at the start.",
  "material_bed_temp_wait",
  "",
  []
 ],
 [
  "Machine",
  "Wait for Nozzle Heatup",
  "Whether to wait until the nozzle temperature is reached at the start.",
  "material_print_temp_wait",
  "",
  []
 ],
 [
  "Machine",
  "Include Material Temperatures",
  "Whether to include nozzle temperature commands at the start of the gcode. When the start_gcode already contains nozzle temperature commands Cura frontend will automatically disable this setting.",
  "material_print_temp_prepend",
  "",
  []
 ],
 [
  "Machine",
  "Include Build Plate Temperature",
  "Whether to include build plate temperature commands at the start of the gcode. When the start_gcode already contains build plate temperature commands Cura frontend will automatically disable this setting.",
  "material_bed_temp_prepend",
  "",
  []
 ],
 [
  "Machine",
  "Machine Width",
  "The width (X-direction) of the printable area.",
  "machine_width",
  "",
  []
 ],
 [
  "Machine",
  "Machine Depth",
  "The depth (Y-direction) of the printable area.",
  "machine_depth",
  "",
  []
 ],
 [
  "Machine",
  "Machine Height",
  "The height (Z-direction) of the printable area.",
  "machine_height",
  "",
  []
 ],
 [
  "Machine",
  "Build Plate Shape",
  "The shape of the build plate without taking unprintable areas into account.",
  "machine_shape",
  "",
  [
   "Rectangular",
   "Elliptic"
  ]
 ],
 [
  "Machine",
  "Build Plate Type",
  "The type of build plate installed on the printer.",
  "machine_buildplate_type",
  "",
  [
   "Glass",
   "Aluminum"
  ]
 ],
 [
  "Machine",
  "Has Heated Build Plate",
  "Whether the machine has a heated build plate present.",
  "machine_heated_bed",
  "",
  []
 ],
 [
  "Machine",
  "Has Build Volume Temperature Stabilization",
  "Whether the machine is able to stabilize the build volume temperature.",
  "machine_heated_build_volume",
  "",
  []
 ],
 [
  "Machine",
  "Always Write Active Tool",
  "Write active tool after sending temp commands to inactive tool. Required for Dual Extruder printing with Smoothie or other firmware with modal tool commands.",
  "machine_always_write_active_tool",
  "",
  []
 ],
 [
  "Machine",
  "Is Center Origin",
  "Whether the X/Y coordinates of the zero position of the printer is at the center of the printable area.",
  "machine_center_is_zero",
  "",
  []
 ],
 [
  "Machine",
  "Number of Extruders",
  "Number of extruder trains. An extruder train is the combination of a feeder, bowden tube, and nozzle.",
  "machine_extruder_count",
  "",
  []
 ],
 [
  "Machine",
  "Number of Extruders That Are Enabled",
  "Number of extruder trains that are enabled; automatically set in software",
  "extruders_enabled_count",
  "",
  []
 ],
 [
  "Machine",
  "Outer Nozzle Diameter",
  "The outer diameter of the tip of the nozzle.",
  "machine_nozzle_tip_outer_diameter",
  "mm",
  []
 ],
 [
  "Machine",
  "Nozzle Angle",
  "The angle between the horizontal plane and the conical part right above the tip of the nozzle.",
  "machine_nozzle_expansion_angle",
  "\u00b0",
  []
 ],
 [
  "Machine",
  "Heat Zone Length",
  "The distance from the tip of the nozzle in which heat from the nozzle is transferred to the filament.",
  "machine_heat_zone_length",
  "mm",
  []
 ],
 [
  "Machine",
  "Enable Nozzle Temperature Control",
  "Whether to control temperature from Cura. Turn this off to control nozzle temperature from outside of Cura.",
  "machine_nozzle_temp_enabled",
  "",
  []
 ],
 [
  "Machine",
  "Heat Up Speed",
  "The speed (\u00b0C/s) by which the nozzle heats up averaged over the window of normal printing temperatures and the standby temperature.",
  "machine_nozzle_heat_up_speed",
  "\u00b0C/s",
  []
 ],
 [
  "Machine",
  "Cool Down Speed",
  "The speed (\u00b0C/s) by which the nozzle cools down averaged over the window of normal printing temperatures and the standby temperature.",
  "machine_nozzle_cool_down_speed",
  "\u00b0C/s",
  []
 ],
 [
  "Machine",
  "Minimal Time Standby Temperature",
  "The minimal time an extruder has to be inactive before the nozzle is cooled. Only when an extruder is not used for longer than this time will it be allowed to cool down to the standby temperature.",
  "machine_min_cool_heat_time_window",
  "s",
  []
 ],
 [
  "Machine",
  "G-code Flavor",
  "The type of g-code to be generated.",
  "machine_gcode_flavor",
  "",
  [
   "Marlin",
   "Marlin (Volumetric)",
   "RepRap",
   "Ultimaker 2",
   "Griffin",
   "Griffin+Cheetah",
   "Makerbot",
   "Bits from Bytes",
   "Mach3",
   "Repetier",
   "BambuLab"
  ]
 ],
 [
  "Machine",
  "Firmware Retraction",
  "Whether to use firmware retract commands (G10/G11) instead of using the E property in G1 commands to retract the material.",
  "machine_firmware_retract",
  "",
  []
 ],
 [
  "Machine",
  "Extruders Share Heater",
  "Whether the extruders share a single heater rather than each extruder having its own heater.",
  "machine_extruders_share_heater",
  "",
  []
 ],
 [
  "Machine",
  "Extruders Share Nozzle",
  "Whether the extruders share a single nozzle rather than each extruder having its own nozzle. When set to true, it is expected that the printer-start gcode script properly sets up all extruders in an initial retraction state that is known and mutually compatible (either zero or one filament not retracted); in that case the initial retraction status is described, per extruder, by the 'machine_extruders_shared_nozzle_initial_retraction' parameter.",
  "machine_extruders_share_nozzle",
  "",
  []
 ],
 [
  "Machine",
  "Shared Nozzle Initial Retraction",
  "How much the filament of each extruder is assumed to have been retracted from the shared nozzle tip at the completion of the printer-start gcode script; the value should be equal to or greater than the length of the common part of the nozzle's ducts.",
  "machine_extruders_shared_nozzle_initial_retraction",
  "mm",
  []
 ],
 [
  "Machine",
  "Disallowed Areas",
  "A list of polygons with areas the print head is not allowed to enter.",
  "machine_disallowed_areas",
  "",
  []
 ],
 [
  "Machine",
  "Nozzle Disallowed Areas",
  "A list of polygons with areas the nozzle is not allowed to enter.",
  "nozzle_disallowed_areas",
  "",
  []
 ],
 [
  "Machine",
  "Machine Head & Fan Polygon",
  "The dimensions of the print head used to determine 'Safe Model Distance' when printing 'One at a Time'. These numbers relate to the centerline of the first extruder nozzle. Left of the nozzle is 'X Min' and must be negative.  Rear of the nozzle is 'Y Min' and must be negative.  X Max (right) and Y Max (front) are positive numbers.  Gantry height is the dimension from the build plate to the X gantry beam.",
  "machine_head_with_fans_polygon",
  "",
  []
 ],
 [
  "Machine",
  "Gantry Height",
  "The height difference between the tip of the nozzle and the gantry system (X and Y axes).",
  "gantry_height",
  "",
  []
 ],
 [
  "Machine",
  "Print Time Estimation Factor",
  "Multiplier for adjusting print time estimates. 100% shows original estimate. Higher values indicate longer actual print times.",
  "machine_time_estimation_factor",
  "%",
  []
 ],
 [
  "Machine",
  "Nozzle ID",
  "The nozzle ID for an extruder train, such as \"AA 0.4\" and \"BB 0.8\".",
  "machine_nozzle_id",
  "",
  []
 ],
 [
  "Machine",
  "Nozzle Diameter",
  "The inner diameter of the nozzle. Change this setting when using a non-standard nozzle size.",
  "machine_nozzle_size",
  "mm",
  []
 ],
 [
  "Machine",
  "Offset with Extruder",
  "Apply the extruder offset to the coordinate system. Affects all extruders.",
  "machine_use_extruder_offset_to_offset_coords",
  "",
  []
 ],
 [
  "Machine",
  "Start GCode must be first",
  "This setting controls if the start-gcode is forced to always be the first g-code. Without this option other g-code, such as a T0 can be inserted before the start g-code.",
  "machine_start_gcode_first",
  "",
  []
 ],
 [
  "Machine",
  "Extruder Prime Z Position",
  "The Z coordinate of the position where the nozzle primes at the start of printing.",
  "extruder_prime_pos_z",
  "mm",
  []
 ],
 [
  "Machine",
  "Absolute Extruder Prime Position",
  "Make the extruder prime position absolute rather than relative to the last-known location of the head.",
  "extruder_prime_pos_abs",
  "",
  []
 ],
 [
  "Machine",
  "Maximum Speed X",
  "The maximum speed for the motor of the X-direction.",
  "machine_max_feedrate_x",
  "mm/s",
  []
 ],
 [
  "Machine",
  "Maximum Speed Y",
  "The maximum speed for the motor of the Y-direction.",
  "machine_max_feedrate_y",
  "mm/s",
  []
 ],
 [
  "Machine",
  "Maximum Speed Z",
  "The maximum speed for the motor of the Z-direction.",
  "machine_max_feedrate_z",
  "mm/s",
  []
 ],
 [
  "Machine",
  "Maximum Speed E",
  "The maximum speed of the filament.",
  "machine_max_feedrate_e",
  "mm/s",
  []
 ],
 [
  "Machine",
  "Maximum Acceleration X",
  "Maximum acceleration for the motor of the X-direction",
  "machine_max_acceleration_x",
  "mm/s\u00b2",
  []
 ],
 [
  "Machine",
  "Maximum Acceleration Y",
  "Maximum acceleration for the motor of the Y-direction.",
  "machine_max_acceleration_y",
  "mm/s\u00b2",
  []
 ],
 [
  "Machine",
  "Maximum Acceleration Z",
  "Maximum acceleration for the motor of the Z-direction.",
  "machine_max_acceleration_z",
  "mm/s\u00b2",
  []
 ],
 [
  "Machine",
  "Maximum Filament Acceleration",
  "Maximum acceleration for the motor of the filament.",
  "machine_max_acceleration_e",
  "mm/s\u00b2",
  []
 ],
 [
  "Machine",
  "Default Acceleration",
  "The default acceleration of print head movement.",
  "machine_acceleration",
  "mm/s\u00b2",
  []
 ],
 [
  "Machine",
  "Default X-Y Jerk",
  "Default jerk for movement in the horizontal plane.",
  "machine_max_jerk_xy",
  "mm/s",
  []
 ],
 [
  "Machine",
  "Default Z Jerk",
  "Default jerk for the motor of the Z-direction.",
  "machine_max_jerk_z",
  "mm/s",
  []
 ],
 [
  "Machine",
  "Default Filament Jerk",
  "Default jerk for the motor of the filament.",
  "machine_max_jerk_e",
  "mm/s",
  []
 ],
 [
  "Machine",
  "Steps per Millimeter (X)",
  "How many steps of the stepper motor will result in one millimeter of movement in the X direction.",
  "machine_steps_per_mm_x",
  "",
  []
 ],
 [
  "Machine",
  "Steps per Millimeter (Y)",
  "How many steps of the stepper motor will result in one millimeter of movement in the Y direction.",
  "machine_steps_per_mm_y",
  "",
  []
 ],
 [
  "Machine",
  "Steps per Millimeter (Z)",
  "How many steps of the stepper motor will result in one millimeter of movement in the Z direction.",
  "machine_steps_per_mm_z",
  "",
  []
 ],
 [
  "Machine",
  "Steps per Millimeter (E)",
  "How many steps of the stepper motors will result in moving the feeder wheel by one millimeter around its circumference.",
  "machine_steps_per_mm_e",
  "",
  []
 ],
 [
  "Machine",
  "X Endstop in Positive Direction",
  "Whether the endstop of the X axis is in the positive direction (high X coordinate) or negative (low X coordinate).",
  "machine_endstop_positive_direction_x",
  "",
  []
 ],
 [
  "Machine",
  "Y Endstop in Positive Direction",
  "Whether the endstop of the Y axis is in the positive direction (high Y coordinate) or negative (low Y coordinate).",
  "machine_endstop_positive_direction_y",
  "",
  []
 ],
 [
  "Machine",
  "Z Endstop in Positive Direction",
  "Whether the endstop of the Z axis is in the positive direction (high Z coordinate) or negative (low Z coordinate).",
  "machine_endstop_positive_direction_z",
  "",
  []
 ],
 [
  "Machine",
  "Minimum Feedrate",
  "The minimal movement speed of the print head.",
  "machine_minimum_feedrate",
  "mm/s",
  []
 ],
 [
  "Machine",
  "Feeder Wheel Diameter",
  "The diameter of the wheel that drives the material in the feeder.",
  "machine_feeder_wheel_diameter",
  "mm",
  []
 ],
 [
  "Machine",
  "Scale Fan Speed To 0-1",
  "Scale the fan speed to be between 0 and 1 instead of between 0 and 256.",
  "machine_scale_fan_speed_zero_to_one",
  "",
  []
 ],
 [
  "Machine",
  "Reset flow duration",
  "For any travel move longer than this value, the material flow is reset to the paths target flow",
  "reset_flow_duration",
  "s",
  []
 ],
 [
  "Quality",
  "Layer Height",
  "The height of each layer in mm. Higher values produce faster prints in lower resolution, lower values produce slower prints in higher resolution.",
  "layer_height",
  "mm",
  []
 ],
 [
  "Quality",
  "Initial Layer Height",
  "The height of the initial layer in mm. A thicker initial layer makes adhesion to the build plate easier.",
  "layer_height_0",
  "mm",
  []
 ],
 [
  "Quality",
  "Line Width",
  "Width of a single line. Generally, the width of each line should correspond to the width of the nozzle. However, slightly reducing this value could produce better prints.",
  "line_width",
  "mm",
  []
 ],
 [
  "Quality",
  "Wall Line Width",
  "Width of a single wall line.",
  "wall_line_width",
  "mm",
  []
 ],
 [
  "Quality",
  "Outer Wall Line Width",
  "Width of the outermost wall line. By lowering this value, higher levels of detail can be printed.",
  "wall_line_width_0",
  "mm",
  []
 ],
 [
  "Quality",
  "Inner Wall(s) Line Width",
  "Width of a single wall line for all wall lines except the outermost one.",
  "wall_line_width_x",
  "mm",
  []
 ],
 [
  "Quality",
  "Top/Bottom Line Width",
  "Width of a single top/bottom line.",
  "skin_line_width",
  "mm",
  []
 ],
 [
  "Quality",
  "Infill Line Width",
  "Width of a single infill line.",
  "infill_line_width",
  "mm",
  []
 ],
 [
  "Quality",
  "Skirt/Brim Line Width",
  "Width of a single skirt or brim line.",
  "skirt_brim_line_width",
  "mm",
  []
 ],
 [
  "Quality",
  "Support Line Width",
  "Width of a single support structure line.",
  "support_line_width",
  "mm",
  []
 ],
 [
  "Quality",
  "Support Interface Line Width",
  "Width of a single line of support roof or floor.",
  "support_interface_line_width",
  "mm",
  []
 ],
 [
  "Quality",
  "Support Roof Line Width",
  "Width of a single support roof line.",
  "support_roof_line_width",
  "mm",
  []
 ],
 [
  "Quality",
  "Support Floor Line Width",
  "Width of a single support floor line.",
  "support_bottom_line_width",
  "mm",
  []
 ],
 [
  "Quality",
  "Prime Tower Line Width",
  "Width of a single prime tower line.",
  "prime_tower_line_width",
  "mm",
  []
 ],
 [
  "Quality",
  "Initial Layer Line Width",
  "Multiplier of the line width on the first layer. Increasing this could improve bed adhesion.",
  "initial_layer_line_width_factor",
  "%",
  []
 ],
 [
  "Walls",
  "Wall Extruder",
  "The extruder train used for printing the walls. This is used in multi-extrusion.",
  "wall_extruder_nr",
  "",
  []
 ],
 [
  "Walls",
  "Outer Wall Extruder",
  "The extruder train used for printing the outer wall. This is used in multi-extrusion.",
  "wall_0_extruder_nr",
  "",
  []
 ],
 [
  "Walls",
  "Inner Wall Extruder",
  "The extruder train used for printing the inner walls. This is used in multi-extrusion.",
  "wall_x_extruder_nr",
  "",
  []
 ],
 [
  "Walls",
  "Wall Thickness",
  "The thickness of the walls in the horizontal direction. This value divided by the wall line width defines the number of walls.",
  "wall_thickness",
  "mm",
  []
 ],
 [
  "Walls",
  "Wall Line Count",
  "The number of walls. When calculated by the wall thickness, this value is rounded to a whole number.",
  "wall_line_count",
  "",
  []
 ],
 [
  "Walls",
  "Wall Transition Length",
  "When transitioning between different numbers of walls as the part becomes thinner, a certain amount of space is allotted to split or join the wall lines.",
  "wall_transition_length",
  "mm",
  []
 ],
 [
  "Walls",
  "Wall Distribution Count",
  "The number of walls, counted from the center, over which the variation needs to be spread. Lower values mean that the outer walls don't change in width.",
  "wall_distribution_count",
  "",
  []
 ],
 [
  "Walls",
  "Wall Transitioning Threshold Angle",
  "When to create transitions between even and odd numbers of walls. A wedge shape with an angle greater than this setting will not have transitions and no walls will be printed in the center to fill the remaining space. Reducing this setting reduces the number and length of these center walls, but may leave gaps or overextrude.",
  "wall_transition_angle",
  "\u00b0",
  []
 ],
 [
  "Walls",
  "Wall Transitioning Filter Distance",
  "If it would be transitioning back and forth between different numbers of walls in quick succession, don't transition at all. Remove transitions if they are closer together than this distance.",
  "wall_transition_filter_distance",
  "mm",
  []
 ],
 [
  "Walls",
  "Wall Transitioning Filter Margin",
  "Prevent transitioning back and forth between one extra wall and one less. This margin extends the range of line widths which follow to [Minimum Wall Line Width - Margin, 2 * Minimum Wall Line Width + Margin]. Increasing this margin reduces the number of transitions, which reduces the number of extrusion starts/stops and travel time. However, large line width variation can lead to under- or overextrusion problems.",
  "wall_transition_filter_deviation",
  "mm",
  []
 ],
 [
  "Walls",
  "Outer Wall Wipe Distance",
  "Distance of a travel move inserted after the outer wall, to hide the Z seam better.",
  "wall_0_wipe_dist",
  "mm",
  []
 ],
 [
  "Walls",
  "Outer Wall Inset",
  "Inset applied to the path of the outer wall. If the outer wall is smaller than the nozzle, and printed after the inner walls, use this offset to get the hole in the nozzle to overlap with the inner walls instead of the outside of the model.",
  "wall_0_inset",
  "mm",
  []
 ],
 [
  "Walls",
  "Inner Wall Inset",
  "Inset applied to the path of the inner wall(s). The infill will move along with the new boundary set by the innermost inner wall",
  "wall_x_inset",
  "mm",
  []
 ],
 [
  "Walls",
  "Optimize Wall Printing Order",
  "Optimize the order in which walls are printed so as to reduce the number of retractions and the distance travelled. Most parts will benefit from this being enabled but some may actually take longer so please compare the print time estimates with and without optimization. First layer is not optimized when choosing brim as build plate adhesion type.",
  "optimize_wall_printing_order",
  "",
  []
 ],
 [
  "Walls",
  "Wall Ordering",
  "Determines the order in which walls are printed. Printing outer walls earlier helps with dimensional accuracy, as faults from inner walls cannot propagate to the outside. However printing them later allows them to stack better when overhangs are printed. When there is an uneven amount of total innner walls, the 'center last line' is always printed last.",
  "inset_direction",
  "",
  [
   "Inside To Outside",
   "Outside To Inside"
  ]
 ],
 [
  "Walls",
  "Initial Layer Wall Ordering",
  "Determines the order in which walls are printed on the initial layer. This allows different wall ordering specifically for the first layer to improve bed adhesion. When not changed by user, the Wall Ordering setting value is used.",
  "initial_layer_inset_direction",
  "",
  [
   "Inside To Outside",
   "Outside To Inside"
  ]
 ],
 [
  "Walls",
  "Alternate Extra Wall",
  "Prints an extra wall at every other layer. This way infill gets caught between these extra walls, resulting in stronger prints.",
  "alternate_extra_perimeter",
  "",
  []
 ],
 [
  "Walls",
  "Minimum Wall Line Width",
  "For thin structures around once or twice the nozzle size, the line widths need to be altered to adhere to the thickness of the model. This setting controls the minimum line width allowed for the walls. The minimum line widths inherently also determine the maximum line widths, since we transition from N to N+1 walls at some geometry thickness where the N walls are wide and the N+1 walls are narrow. The widest possible wall line is twice the Minimum Wall Line Width.",
  "min_wall_line_width",
  "mm",
  []
 ],
 [
  "Walls",
  "Minimum Even Wall Line Width",
  "The minimum line width for normal polygonal walls. This setting determines at which model thickness we switch from printing a single thin wall line, to printing two wall lines. A higher Minimum Even Wall Line Width leads to a higher maximum odd wall line width. The maximum even wall line width is calculated as Outer Wall Line Width + 0.5 * Minimum Odd Wall Line Width.",
  "min_even_wall_line_width",
  "mm",
  []
 ],
 [
  "Walls",
  "Minimum Odd Wall Line Width",
  "The minimum line width for middle line gap filler polyline walls. This setting determines at which model thickness we switch from printing two wall lines, to printing two outer walls and a single central wall in the middle. A higher Minimum Odd Wall Line Width leads to a higher maximum even wall line width. The maximum odd wall line width is calculated as 2 * Minimum Even Wall Line Width.",
  "min_odd_wall_line_width",
  "mm",
  []
 ],
 [
  "Walls",
  "Print Thin Walls",
  "Print pieces of the model which are horizontally thinner than the nozzle size.",
  "fill_outline_gaps",
  "",
  []
 ],
 [
  "Walls",
  "Minimum Feature Size",
  "Minimum thickness of thin features. Model features that are thinner than this value will not be printed, while features thicker than the Minimum Feature Size will be widened to the Minimum Wall Line Width.",
  "min_feature_size",
  "mm",
  []
 ],
 [
  "Walls",
  "Minimum Thin Wall Line Width",
  "Width of the wall that will replace thin features (according to the Minimum Feature Size) of the model. If the Minimum Wall Line Width is thinner than the thickness of the feature, the wall will become as thick as the feature itself.",
  "min_bead_width",
  "mm",
  []
 ],
 [
  "Walls",
  "Horizontal Expansion",
  "Amount of offset applied to all polygons in each layer. Positive values can compensate for too big holes; negative values can compensate for too small holes.",
  "xy_offset",
  "mm",
  []
 ],
 [
  "Walls",
  "Initial Layer Horizontal Expansion",
  "Amount of offset applied to all polygons in the first layer. A negative value can compensate for squishing of the first layer known as \"elephant's foot\".",
  "xy_offset_layer_0",
  "mm",
  []
 ],
 [
  "Walls",
  "Hole Horizontal Expansion",
  "When greater than zero, the Hole Horizontal Expansion is the amount of offset applied to all holes in each layer. Positive values increase the size of the holes, negative values reduce the size of the holes. When this setting is enabled it can be further tuned with Hole Horizontal Expansion Max Diameter.",
  "hole_xy_offset",
  "mm",
  []
 ],
 [
  "Walls",
  "Hole Horizontal Expansion Max Diameter",
  "When greater than zero, the Hole Horizontal Expansion is gradually applied on small holes (small holes are expanded more). When set to zero the Hole Horizontal Expansion will be applied to all holes. Holes larger than the Hole Horizontal Expansion Max Diameter are not expanded.",
  "hole_xy_offset_max_diameter",
  "mm",
  []
 ],
 [
  "Walls",
  "Z Seam Alignment",
  "Starting point of each path in a layer. When paths in consecutive layers start at the same point a vertical seam may show on the print. When aligning these near a user specified location, the seam is easiest to remove. When placed randomly the inaccuracies at the paths' start will be less noticeable. When taking the shortest path the print will be quicker.",
  "z_seam_type",
  "",
  [
   "User Specified",
   "Shortest",
   "Random",
   "Sharpest Corner"
  ]
 ],
 [
  "Walls",
  "Z Seam On Vertex",
  "Place the z-seam on a polygon vertex. Switching this off can place the seam between vertices as well. (Keep in mind that this won't override the restrictions on placing the seam on an unsupported overhang.)",
  "z_seam_on_vertex",
  "",
  []
 ],
 [
  "Walls",
  "Z Seam Position",
  "The position near where to start printing each part in a layer. Note: For the 'Middle' option, the reference point differs critically based on Z Seam Relative setting - it will be the middle of the buildplate (absolute) or the middle of each object (relative), resulting in completely different seam placements.",
  "z_seam_position",
  "",
  [
   "Back Left",
   "Back",
   "Back Right",
   "Right",
   "Front Right",
   "Front",
   "Front Left",
   "Left",
   "Middle"
  ]
 ],
 [
  "Walls",
  "Z Seam X",
  "The X coordinate of the position near where to start printing each part in a layer. When Z Seam Relative is disabled, this is an absolute position on the buildplate. When enabled, this is relative to each object's center.",
  "z_seam_x",
  "mm",
  []
 ],
 [
  "Walls",
  "Z Seam Y",
  "The Y coordinate of the position near where to start printing each part in a layer. When Z Seam Relative is disabled, this is an absolute position on the buildplate. When enabled, this is relative to each object's center.",
  "z_seam_y",
  "mm",
  []
 ],
 [
  "Walls",
  "Seam Corner Preference",
  "Control how corners on the model outline influence the position of the seam. Hide Seam makes the seam more likely to occur on an inside corner. Expose Seam makes the seam more likely to occur on an outside corner. Hide or Expose Seam makes the seam more likely to occur at an inside or outside corner. Smart Hiding allows both inside and outside corners, but chooses inside corners more frequently, if appropriate.",
  "z_seam_corner",
  "",
  [
   "Hide Seam",
   "Expose Seam",
   "Hide or Expose Seam",
   "Smart Hiding"
  ]
 ],
 [
  "Walls",
  "Z Seam Relative",
  "When enabled, the z seam coordinates are relative to each part's centre. When disabled, the coordinates define an absolute position on the build plate. This setting is critical for the 'Middle' Z Seam Position option: relative positioning places the seam at the middle of each object, while absolute positioning places it at the middle of the buildplate, resulting in completely different seam placements.",
  "z_seam_relative",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Top Surface Skin Extruder",
  "The extruder train used for printing the top most skin. This is used in multi-extrusion.",
  "roofing_extruder_nr",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Top Surface Skin Layers",
  "The number of top most skin layers. Usually only one top most layer is sufficient to generate higher quality top surfaces.",
  "roofing_layer_count",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Top Surface Skin Line Width",
  "Width of a single line of the areas at the top of the print.",
  "roofing_line_width",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Top Surface Skin Pattern",
  "The pattern of the top most layers.",
  "roofing_pattern",
  "",
  [
   "Lines",
   "Concentric",
   "Zig Zag"
  ]
 ],
 [
  "Top/Bottom",
  "Monotonic Top Surface Order",
  "Print top surface lines in an ordering that causes them to always overlap with adjacent lines in a single direction. This takes slightly more time to print, but makes flat surfaces look more consistent.",
  "roofing_monotonic",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Top Surface Skin Line Directions",
  "A list of integer line directions to use when the top surface skin layers use the lines or zig zag pattern. Elements from the list are used sequentially as the layers progress and when the end of the list is reached, it starts at the beginning again. The list items are separated by commas and the whole list is contained in square brackets. Default is an empty list which means use the traditional default angles (45 and 135 degrees).",
  "roofing_angles",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Top Surface Expansion",
  "Determines how much the top surfaces are expanded beneath overlapping surfaces. By adjusting this value, you can ensure that the outer edges of the top surfaces are concealed by the layers above, resulting in a better visual quality, particularly for models with curved surfaces.",
  "roofing_expansion",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Bottom Surface Skin Extruder",
  "The extruder train used for printing the bottom most skin. This is used in multi-extrusion.",
  "flooring_extruder_nr",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Bottom Surface Skin Layers",
  "The number of bottom most skin layers. Usually only one bottom most layer is sufficient to generate higher quality bottom surfaces.",
  "flooring_layer_count",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Bottom Surface Skin Line Width",
  "Width of a single line of the areas at the bottom of the print.",
  "flooring_line_width",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Bottom Surface Skin Pattern",
  "The pattern of the bottom most layers.",
  "flooring_pattern",
  "",
  [
   "Lines",
   "Concentric",
   "Zig Zag"
  ]
 ],
 [
  "Top/Bottom",
  "Monotonic Bottom Surface Order",
  "Print bottom surface lines in an ordering that causes them to always overlap with adjacent lines in a single direction. This takes slightly more time to print, but makes flat surfaces look more consistent.",
  "flooring_monotonic",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Bottom Surface Skin Line Directions",
  "A list of integer line directions to use when the bottom surface skin layers use the lines or zig zag pattern. Elements from the list are used sequentially as the layers progress and when the end of the list is reached, it starts at the beginning again. The list items are separated by commas and the whole list is contained in square brackets. Default is an empty list which means use the traditional default angles (45 and 135 degrees).",
  "flooring_angles",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Top/Bottom Extruder",
  "The extruder train used for printing the top and bottom skin. This is used in multi-extrusion.",
  "top_bottom_extruder_nr",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Top/Bottom Thickness",
  "The thickness of the top/bottom layers in the print. This value divided by the layer height defines the number of top/bottom layers.",
  "top_bottom_thickness",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Top Thickness",
  "The thickness of the top layers in the print. This value divided by the layer height defines the number of top layers.",
  "top_thickness",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Top Layers",
  "The number of top layers. When calculated by the top thickness, this value is rounded to a whole number.",
  "top_layers",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Bottom Thickness",
  "The thickness of the bottom layers in the print. This value divided by the layer height defines the number of bottom layers.",
  "bottom_thickness",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Bottom Layers",
  "The number of bottom layers. When calculated by the bottom thickness, this value is rounded to a whole number.",
  "bottom_layers",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Initial Bottom Layers",
  "The number of initial bottom layers, from the build-plate upwards. When calculated by the bottom thickness, this value is rounded to a whole number.",
  "initial_bottom_layers",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Top/Bottom Pattern",
  "The pattern of the top/bottom layers.",
  "top_bottom_pattern",
  "",
  [
   "Lines",
   "Concentric",
   "Zig Zag"
  ]
 ],
 [
  "Top/Bottom",
  "Bottom Pattern Initial Layer",
  "The pattern on the bottom of the print on the first layer.",
  "top_bottom_pattern_0",
  "",
  [
   "Lines",
   "Concentric",
   "Zig Zag"
  ]
 ],
 [
  "Top/Bottom",
  "Top/Bottom/Skin Merge Distance",
  "On sloped areas especially, top/bottom can become very small or narrow, while skin is nearby. This will sometimes cause walls not to print well. Merge top/bottom into skin when areas become too thin, where 'too thin' is defined by the merge distance (any thinner is merged into a neighbouring area if present).",
  "top_bottom_skin_merge_distance",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Connect Top/Bottom Polygons",
  "Connect top/bottom skin paths where they run next to each other. For the concentric pattern enabling this setting greatly reduces the travel time, but because the connections can happen midway over infill this feature can reduce the top surface quality.",
  "connect_skin_polygons",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Monotonic Top/Bottom Order",
  "Print top/bottom lines in an ordering that causes them to always overlap with adjacent lines in a single direction. This takes slightly more time to print, but makes flat surfaces look more consistent.",
  "skin_monotonic",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Top/Bottom Line Directions",
  "A list of integer line directions to use when the top/bottom layers use the lines or zig zag pattern. Elements from the list are used sequentially as the layers progress and when the end of the list is reached, it starts at the beginning again. The list items are separated by commas and the whole list is contained in square brackets. Default is an empty list which means use the traditional default angles (45 and 135 degrees).",
  "skin_angles",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Small Top/Bottom Width",
  "Small top/bottom regions are filled with walls instead of the default top/bottom pattern. This helps to avoids jerky motions. Off for the topmost (air-exposed) layer by default (see 'Small Top/Bottom On Surface').",
  "small_skin_width",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Small Top/Bottom On Surface",
  "Enable small (up to 'Small Top/Bottom Width') regions on the topmost skinned layer (exposed to air) to be filled with walls instead of the default pattern.",
  "small_skin_on_surface",
  "",
  []
 ],
 [
  "Top/Bottom",
  "No Skin in Z Gaps",
  "When the model has small vertical gaps of only a few layers, there should normally be skin around those layers in the narrow space. Enable this setting to not generate skin if the vertical gap is very small. This improves printing time and slicing time, but technically leaves infill exposed to the air.",
  "skin_no_small_gaps_heuristic",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Extra Skin Wall Count",
  "Replaces the outermost part of the top/bottom pattern with a number of concentric lines. Using one or two lines improves roofs that start on infill material.",
  "skin_outline_count",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Enable Ironing",
  "Go over the top surface one additional time, but this time extruding very little material. This is meant to melt the plastic on top further, creating a smoother surface. The pressure in the nozzle chamber is kept high so that the creases in the surface are filled with material.",
  "ironing_enabled",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Iron Only Highest Layer",
  "Only perform ironing on the very last layer of the mesh. This saves time if the lower layers don't need a smooth surface finish.",
  "ironing_only_highest_layer",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Ironing Pattern",
  "The pattern to use for ironing top surfaces.",
  "ironing_pattern",
  "",
  [
   "Concentric",
   "Zig Zag"
  ]
 ],
 [
  "Top/Bottom",
  "Monotonic Ironing Order",
  "Print ironing lines in an ordering that causes them to always overlap with adjacent lines in a single direction. This takes slightly more time to print, but makes flat surfaces look more consistent.",
  "ironing_monotonic",
  "",
  []
 ],
 [
  "Top/Bottom",
  "Ironing Line Spacing",
  "The distance between the lines of ironing.",
  "ironing_line_spacing",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Ironing Flow",
  "The amount of material, relative to a normal skin line, to extrude during ironing. Keeping the nozzle filled helps filling some of the crevices of the top surface, but too much results in overextrusion and blips on the side of the surface.",
  "ironing_flow",
  "%",
  []
 ],
 [
  "Top/Bottom",
  "Ironing Inset",
  "A distance to keep from the edges of the model. Ironing all the way to the edge of the mesh may result in a jagged edge on your print.",
  "ironing_inset",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Ironing Speed",
  "The speed at which to pass over the top surface.",
  "speed_ironing",
  "mm/s",
  []
 ],
 [
  "Top/Bottom",
  "Ironing Acceleration",
  "The acceleration with which ironing is performed.",
  "acceleration_ironing",
  "mm/s\u00b2",
  []
 ],
 [
  "Top/Bottom",
  "Ironing Jerk",
  "The maximum instantaneous velocity change while performing ironing.",
  "jerk_ironing",
  "mm/s",
  []
 ],
 [
  "Top/Bottom",
  "Skin Overlap Percentage",
  "Adjust the amount of overlap between the walls and (the endpoints of) the skin-centerlines, as a percentage of the line widths of the skin lines and the innermost wall. A slight overlap allows the walls to connect firmly to the skin. Note that, given an equal skin and wall line-width, any percentage over 50% may already cause any skin to go past the wall, because at that point the position of the nozzle of the skin-extruder may already reach past the middle of the wall.",
  "skin_overlap",
  "%",
  []
 ],
 [
  "Top/Bottom",
  "Skin Overlap",
  "Adjust the amount of overlap between the walls and (the endpoints of) the skin-centerlines. A slight overlap allows the walls to connect firmly to the skin. Note that, given an equal skin and wall line-width, any value over half the width of the wall may already cause any skin to go past the wall, because at that point the position of the nozzle of the skin-extruder may already reach past the middle of the wall.",
  "skin_overlap_mm",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Skin Removal Width",
  "The largest width of skin areas which are to be removed. Every skin area smaller than this value will disappear. This can help in limiting the amount of time and material spent on printing top/bottom skin at slanted surfaces in the model.",
  "skin_preshrink",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Top Skin Removal Width",
  "The largest width of top skin areas which are to be removed. Every skin area smaller than this value will disappear. This can help in limiting the amount of time and material spent on printing top skin at slanted surfaces in the model.",
  "top_skin_preshrink",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Bottom Skin Removal Width",
  "The largest width of bottom skin areas which are to be removed. Every skin area smaller than this value will disappear. This can help in limiting the amount of time and material spent on printing bottom skin at slanted surfaces in the model.",
  "bottom_skin_preshrink",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Skin Expand Distance",
  "The distance the skins are expanded into the infill. Higher values makes the skin attach better to the infill pattern and makes the walls on neighboring layers adhere better to the skin. Lower values save amount of material used.",
  "expand_skins_expand_distance",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Top Skin Expand Distance",
  "The distance the top skins are expanded into the infill. Higher values makes the skin attach better to the infill pattern and makes the walls on the layer above adhere better to the skin. Lower values save amount of material used.",
  "top_skin_expand_distance",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Bottom Skin Expand Distance",
  "The distance the bottom skins are expanded into the infill. Higher values makes the skin attach better to the infill pattern and makes the skin adhere better to the walls on the layer below. Lower values save amount of material used.",
  "bottom_skin_expand_distance",
  "mm",
  []
 ],
 [
  "Top/Bottom",
  "Maximum Skin Angle for Expansion",
  "Top and/or bottom surfaces of your object with an angle larger than this setting, won't have their top/bottom skin expanded. This avoids expanding the narrow skin areas that are created when the model surface has a near vertical slope. An angle of 0\u00b0 is horizontal and will cause no skin to be expanded, while an angle of 90\u00b0 is vertical and will cause all skin to be expanded.",
  "max_skin_angle_for_expansion",
  "\u00b0",
  []
 ],
 [
  "Top/Bottom",
  "Minimum Skin Width for Expansion",
  "Skin areas narrower than this are not expanded. This avoids expanding the narrow skin areas that are created when the model surface has a slope close to the vertical.",
  "min_skin_width_for_expansion",
  "mm",
  []
 ],
 [
  "Infill",
  "Infill Extruder",
  "The extruder train used for printing infill. This is used in multi-extrusion.",
  "infill_extruder_nr",
  "",
  []
 ],
 [
  "Infill",
  "Infill Density",
  "Adjusts the density of infill of the print.",
  "infill_sparse_density",
  "%",
  []
 ],
 [
  "Infill",
  "Infill Line Distance",
  "Distance between the printed infill lines. This setting is calculated by the infill density and the infill line width.",
  "infill_line_distance",
  "mm",
  []
 ],
 [
  "Infill",
  "Infill Pattern",
  "<html>The pattern of the infill material of the print.<ul><li>The Line and Zig Zag infill swap direction on alternate layers, reducing material cost.</li><li>The Grid, Triangle, Tri-Hexagon, Cubic, Octet, Quarter Cubic, Cross, and Concentric patterns are fully printed every layer.</li><li>Gyroid, Honeycomb, Octagon, Cubic, Quarter Cubic, and Octet infill change with every layer to provide a more equal distribution of strength over each direction.</li><li>Lightning infill tries to minimize the infill, by only supporting the ceiling of the object.</li></ul>\u26a0 Grid, Triangles, and Cubic infill patterns contain intersecting lines, that may cause your nozzle to bump into printed lines, and your printer to vibrate. Use with caution.<br/></html>",
  "infill_pattern",
  "",
  [
   "Lines",
   "Tri-Hexagon",
   "Cubic Subdivision",
   "Octet",
   "Quarter Cubic",
   "Concentric",
   "Zig Zag",
   "Cross",
   "Cross 3D",
   "Gyroid",
   "Lightning",
   "Honeycomb",
   "Octagon",
   "Grid",
   "Cubic",
   "Triangles"
  ]
 ],
 [
  "Infill",
  "Connect Infill Lines",
  "Connect the ends where the infill pattern meets the inner wall using a line which follows the shape of the inner wall. Enabling this setting can make the infill adhere to the walls better and reduce the effects of infill on the quality of vertical surfaces. Disabling this setting reduces the amount of material used.",
  "zig_zaggify_infill",
  "",
  []
 ],
 [
  "Infill",
  "Connect Infill Polygons",
  "Connect infill paths where they run next to each other. For infill patterns which consist of several closed polygons, enabling this setting greatly reduces the travel time.",
  "connect_infill_polygons",
  "",
  []
 ],
 [
  "Infill",
  "Infill Line Directions",
  "A list of integer line directions to use. Elements from the list are used sequentially as the layers progress and when the end of the list is reached, it starts at the beginning again. The list items are separated by commas and the whole list is contained in square brackets. Default is an empty list which means use the traditional default angles (45 and 135 degrees for the lines and zig zag patterns and 45 degrees for all other patterns).",
  "infill_angles",
  "",
  []
 ],
 [
  "Infill",
  "Infill X Offset",
  "The infill pattern is moved this distance along the X axis.",
  "infill_offset_x",
  "mm",
  []
 ],
 [
  "Infill",
  "Infill Y Offset",
  "The infill pattern is moved this distance along the Y axis.",
  "infill_offset_y",
  "mm",
  []
 ],
 [
  "Infill",
  "Infill Line Multiplier",
  "Convert each infill line to this many lines. The extra lines do not cross over each other, but avoid each other. This makes the infill stiffer, but increases print time and material usage.",
  "infill_multiplier",
  "",
  []
 ],
 [
  "Infill",
  "Extra Infill Wall Count",
  "Add extra walls around the infill area. Such walls can make top/bottom skin lines sag down less which means you need less top/bottom skin layers for the same quality at the cost of some extra material.\nThis feature can combine with the Connect Infill Polygons to connect all the infill into a single extrusion path without the need for travels or retractions if configured right.",
  "infill_wall_line_count",
  "",
  []
 ],
 [
  "Infill",
  "Cubic Subdivision Shell",
  "An addition to the radius from the center of each cube to check for the boundary of the model, as to decide whether this cube should be subdivided. Larger values lead to a thicker shell of small cubes near the boundary of the model.",
  "sub_div_rad_add",
  "mm",
  []
 ],
 [
  "Infill",
  "Infill Overlap Percentage",
  "The amount of overlap between the infill and the walls as a percentage of the infill line width. A slight overlap allows the walls to connect firmly to the infill.",
  "infill_overlap",
  "%",
  []
 ],
 [
  "Infill",
  "Infill Overlap",
  "The amount of overlap between the infill and the walls. A slight overlap allows the walls to connect firmly to the infill.",
  "infill_overlap_mm",
  "mm",
  []
 ],
 [
  "Infill",
  "Infill Wipe Distance",
  "Distance of a travel move inserted after every infill line, to make the infill stick to the walls better. This option is similar to infill overlap, but without extrusion and only on one end of the infill line.",
  "infill_wipe_dist",
  "mm",
  []
 ],
 [
  "Infill",
  "Infill Layer Thickness",
  "The thickness per layer of infill material. This value should always be a multiple of the layer height and is otherwise rounded.",
  "infill_sparse_thickness",
  "mm",
  []
 ],
 [
  "Infill",
  "Gradual Infill Steps",
  "Number of times to reduce the infill density by half when getting further below top surfaces. Areas which are closer to top surfaces get a higher density, up to the Infill Density.",
  "gradual_infill_steps",
  "",
  []
 ],
 [
  "Infill",
  "Gradual Infill Step Height",
  "The height of infill of a given density before switching to half the density.",
  "gradual_infill_step_height",
  "mm",
  []
 ],
 [
  "Infill",
  "Infill Before Walls",
  "Print the infill before printing the walls. Printing the walls first may lead to more accurate walls, but overhangs print worse. Printing the infill first leads to sturdier walls, but the infill pattern might sometimes show through the surface.",
  "infill_before_walls",
  "",
  []
 ],
 [
  "Infill",
  "Minimum Infill Area",
  "Don't generate areas of infill smaller than this (use skin instead).",
  "min_infill_area",
  "mm\u00b2",
  []
 ],
 [
  "Infill",
  "Infill Support",
  "Print infill structures only where tops of the model should be supported. Enabling this reduces print time and material usage, but leads to ununiform object strength.",
  "infill_support_enabled",
  "",
  []
 ],
 [
  "Infill",
  "Infill Overhang Angle",
  "The minimum angle of internal overhangs for which infill is added. At a value of 0\u00b0 objects are totally filled with infill, 90\u00b0 will not provide any infill.",
  "infill_support_angle",
  "\u00b0",
  []
 ],
 [
  "Infill",
  "Infill Skin Support",
  "Print a solid infill pattern just below skin to avoid printing the skin over air.",
  "skin_support",
  "",
  []
 ],
 [
  "Infill",
  "Skin Support Speed",
  "The speed at which skin support regions are printed.",
  "skin_support_speed",
  "mm/s",
  []
 ],
 [
  "Infill",
  "Skin Support Flow",
  "When printing skin support regions, the amount of material extruded is multiplied by this value.",
  "skin_support_material_flow",
  "%",
  []
 ],
 [
  "Infill",
  "Skin Support Density",
  "The density of the skin support layer. Values less than 100 will increase the gaps between the lines.",
  "skin_support_density",
  "%",
  []
 ],
 [
  "Infill",
  "Skin Support Fan Speed",
  "Percentage fan speed to use when printing skin support.",
  "skin_support_fan_speed",
  "%",
  []
 ],
 [
  "Infill",
  "Interlace Skin Support Lines",
  "When enabled, skin support lines will be printed interlaced, i.e. in 2 monotonic passes so that adjacent lines won't be printed just after each other. The lines of the first pass then have more time to cool down and are stronger when the second pass is added.",
  "skin_support_interlace_lines",
  "",
  []
 ],
 [
  "Infill",
  "Lightning Infill Support Angle",
  "Determines when a lightning infill layer has to support anything above it. Measured in the angle given the thickness of a layer.",
  "lightning_infill_support_angle",
  "\u00b0",
  []
 ],
 [
  "Infill",
  "Lightning Infill Overhang Angle",
  "Determines when a lightning infill layer has to support the model above it. Measured in the angle given the thickness.",
  "lightning_infill_overhang_angle",
  "\u00b0",
  []
 ],
 [
  "Infill",
  "Lightning Infill Prune Angle",
  "The endpoints of infill lines are shortened to save on material. This setting is the angle of overhang of the endpoints of these lines.",
  "lightning_infill_prune_angle",
  "\u00b0",
  []
 ],
 [
  "Infill",
  "Lightning Infill Straightening Angle",
  "The infill lines are straightened out to save on printing time. This is the maximum angle of overhang allowed across the length of the infill line.",
  "lightning_infill_straightening_angle",
  "\u00b0",
  []
 ],
 [
  "Infill",
  "Infill Start/End Move Inwards Length",
  "When starting or ending infill print, add an inwards extrusion move so that the tips of the infill won't impact the outer wall. This can be useful when the infill is printed at very high speed.",
  "infill_move_inwards_length",
  "mm",
  []
 ],
 [
  "Infill",
  "Infill Start Move Inwards Length",
  "When starting infill print, add an inwards extrusion move so that the tips of the infill won't impact the outer wall. This can be useful when the infill is printed at very high speed.",
  "infill_start_move_inwards_length",
  "mm",
  []
 ],
 [
  "Infill",
  "Infill End Move Inwards Length",
  "When starting or ending infill print, add an inwards extrusion move so that the tips of the infill won't impact the outer wall. This can be useful when the infill is printed at very high speed.",
  "infill_end_move_inwards_length",
  "mm",
  []
 ],
 [
  "Infill",
  "Infill Start/End Preference",
  "<ul><li><b>Start at closest:</b> Infill will start at the position that is the closest to the previous position.</li><li><b>Start at random:</b> Use a random position for each infill area. This prevents one segment becoming the strongest, but it does so at the cost of an additional travel move.</li><li><b>End close to seam:</b> the infill lines will be ordered so that they end as close as possible to the next wall seam. If required, an infill line will be split to provide an appropriate ending position. This helps shortening the travel move between the infill and the wall start position, which should provide a better wall seam, at the cost of adding travel moves during infill print.<br/>\u2139\ufe0f Note that this will be applied only when walls are printed just after infill.</li></ul>",
  "infill_start_end_preference",
  "",
  [
   "Start at closest",
   "Start at random",
   "End close to seam"
  ]
 ],
 [
  "Material",
  "Default Printing Temperature",
  "The default temperature used for printing. This should be the \"base\" temperature of a material. All other print temperatures should use offsets based on this value",
  "default_material_print_temperature",
  "\u00b0C",
  []
 ],
 [
  "Material",
  "Build Volume Temperature",
  "The temperature of the environment to print in. If this is 0, the build volume temperature will not be adjusted.",
  "build_volume_temperature",
  "\u00b0C",
  []
 ],
 [
  "Material",
  "Printing Temperature",
  "The temperature used for printing.",
  "material_print_temperature",
  "\u00b0C",
  []
 ],
 [
  "Material",
  "Printing Temperature Initial Layer",
  "The temperature used for printing the first layer.",
  "material_print_temperature_layer_0",
  "\u00b0C",
  []
 ],
 [
  "Material",
  "Initial Printing Temperature",
  "The minimal temperature while heating up to the Printing Temperature at which printing can already start.",
  "material_initial_print_temperature",
  "\u00b0C",
  []
 ],
 [
  "Material",
  "Final Printing Temperature",
  "The temperature to which to already start cooling down just before the end of printing.",
  "material_final_print_temperature",
  "\u00b0C",
  []
 ],
 [
  "Material",
  "Extrusion Cool Down Speed Modifier",
  "The extra speed by which the nozzle cools while extruding. The same value is used to signify the heat up speed lost when heating up while extruding.",
  "material_extrusion_cool_down_speed",
  "\u00b0C/s",
  []
 ],
 [
  "Material",
  "Default Build Plate Temperature",
  "The default temperature used for the heated build plate. This should be the \"base\" temperature of a build plate. All other print temperatures should use offsets based on this value",
  "default_material_bed_temperature",
  "\u00b0C",
  []
 ],
 [
  "Material",
  "Build Plate Temperature",
  "The temperature used for the heated build plate. If this is 0, the build plate is left unheated.",
  "material_bed_temperature",
  "\u00b0C",
  []
 ],
 [
  "Material",
  "Build Plate Temperature Initial Layer",
  "The temperature used for the heated build plate at the first layer. If this is 0, the build plate is left unheated during the first layer.",
  "material_bed_temperature_layer_0",
  "\u00b0C",
  []
 ],
 [
  "Material",
  "Adhesion Tendency",
  "Surface adhesion tendency.",
  "material_adhesion_tendency",
  "",
  []
 ],
 [
  "Material",
  "Surface Energy",
  "Surface energy.",
  "material_surface_energy",
  "%",
  []
 ],
 [
  "Material",
  "Scaling Factor Shrinkage Compensation",
  "To compensate for the shrinkage of the material as it cools down, the model will be scaled with this factor.",
  "material_shrinkage_percentage",
  "%",
  []
 ],
 [
  "Material",
  "Horizontal Scaling Factor Shrinkage Compensation",
  "To compensate for the shrinkage of the material as it cools down, the model will be scaled with this factor in the XY-direction (horizontally).",
  "material_shrinkage_percentage_xy",
  "%",
  []
 ],
 [
  "Material",
  "Vertical Scaling Factor Shrinkage Compensation",
  "To compensate for the shrinkage of the material as it cools down, the model will be scaled with this factor in the Z-direction (vertically).",
  "material_shrinkage_percentage_z",
  "%",
  []
 ],
 [
  "Material",
  "Crystalline Material",
  "Is this material the type that breaks off cleanly when heated (crystalline), or is it the type that produces long intertwined polymer chains (non-crystalline)?",
  "material_crystallinity",
  "",
  []
 ],
 [
  "Material",
  "Anti-ooze Retracted Position",
  "How far the material needs to be retracted before it stops oozing.",
  "material_anti_ooze_retracted_position",
  "mm",
  []
 ],
 [
  "Material",
  "Anti-ooze Retraction Speed",
  "How fast the material needs to be retracted during a filament switch to prevent oozing.",
  "material_anti_ooze_retraction_speed",
  "mm/s",
  []
 ],
 [
  "Material",
  "Break Preparation Retracted Position",
  "How far the filament can be stretched before it breaks, while heated.",
  "material_break_preparation_retracted_position",
  "mm",
  []
 ],
 [
  "Material",
  "Break Preparation Retraction Speed",
  "How fast the filament needs to be retracted just before breaking it off in a retraction.",
  "material_break_preparation_speed",
  "mm/s",
  []
 ],
 [
  "Material",
  "Break Preparation Temperature",
  "The temperature used to purge material, should be roughly equal to the highest possible printing temperature.",
  "material_break_preparation_temperature",
  "\u00b0C",
  []
 ],
 [
  "Material",
  "Break Retracted Position",
  "How far to retract the filament in order to break it cleanly.",
  "material_break_retracted_position",
  "mm",
  []
 ],
 [
  "Material",
  "Break Retraction Speed",
  "The speed at which to retract the filament in order to break it cleanly.",
  "material_break_speed",
  "mm/s",
  []
 ],
 [
  "Material",
  "Break Temperature",
  "The temperature at which the filament is broken for a clean break.",
  "material_break_temperature",
  "\u00b0C",
  []
 ],
 [
  "Material",
  "Flush Purge Speed",
  "How fast to prime the material after switching to a different material.",
  "material_flush_purge_speed",
  "",
  []
 ],
 [
  "Material",
  "Flush Purge Length",
  "How much material to use to purge the previous material out of the nozzle (in length of filament) when switching to a different material.",
  "material_flush_purge_length",
  "",
  []
 ],
 [
  "Material",
  "End of Filament Purge Speed",
  "How fast to prime the material after replacing an empty spool with a fresh spool of the same material.",
  "material_end_of_filament_purge_speed",
  "",
  []
 ],
 [
  "Material",
  "End of Filament Purge Length",
  "How much material to use to purge the previous material out of the nozzle (in length of filament) when replacing an empty spool with a fresh spool of the same material.",
  "material_end_of_filament_purge_length",
  "",
  []
 ],
 [
  "Material",
  "Maximum Park Duration",
  "How long the material can be kept out of dry storage safely.",
  "material_maximum_park_duration",
  "",
  []
 ],
 [
  "Material",
  "No Load Move Factor",
  "A factor indicating how much the filament gets compressed between the feeder and the nozzle chamber, used to determine how far to move the material for a filament switch.",
  "material_no_load_move_factor",
  "",
  []
 ],
 [
  "Material",
  "Flow",
  "Flow compensation: the amount of material extruded is multiplied by this value.",
  "material_flow",
  "%",
  []
 ],
 [
  "Material",
  "Wall Flow",
  "Flow compensation on wall lines.",
  "wall_material_flow",
  "%",
  []
 ],
 [
  "Material",
  "Outer Wall Flow",
  "Flow compensation on the outermost wall line.",
  "wall_0_material_flow",
  "%",
  []
 ],
 [
  "Material",
  "Inner Wall(s) Flow",
  "Flow compensation on wall lines for all wall lines except the outermost one.",
  "wall_x_material_flow",
  "%",
  []
 ],
 [
  "Material",
  "Top Surface Outer Wall Flow",
  "Flow compensation on the top surface outermost wall line.",
  "wall_0_material_flow_roofing",
  "%",
  []
 ],
 [
  "Material",
  "Top Surface Inner Wall(s) Flow",
  "Flow compensation on top surface wall lines for all wall lines except the outermost one.",
  "wall_x_material_flow_roofing",
  "%",
  []
 ],
 [
  "Material",
  "Bottom Surface Outer Wall Flow",
  "Flow compensation on the bottom surface outermost wall line.",
  "wall_0_material_flow_flooring",
  "%",
  []
 ],
 [
  "Material",
  "Bottom Surface Inner Wall(s) Flow",
  "Flow compensation on bottom surface wall lines for all wall lines except the outermost one.",
  "wall_x_material_flow_flooring",
  "%",
  []
 ],
 [
  "Material",
  "Top/Bottom Flow",
  "Flow compensation on top/bottom lines.",
  "skin_material_flow",
  "%",
  []
 ],
 [
  "Material",
  "Top Surface Skin Flow",
  "Flow compensation on lines of the areas at the top of the print.",
  "roofing_material_flow",
  "%",
  []
 ],
 [
  "Material",
  "Bottom Surface Skin Flow",
  "Flow compensation on lines of the areas at the bottom of the print.",
  "flooring_material_flow",
  "%",
  []
 ],
 [
  "Material",
  "Infill Flow",
  "Flow compensation on infill lines.",
  "infill_material_flow",
  "%",
  []
 ],
 [
  "Material",
  "Skirt/Brim Flow",
  "Flow compensation on skirt or brim lines.",
  "skirt_brim_material_flow",
  "%",
  []
 ],
 [
  "Material",
  "Support Flow",
  "Flow compensation on support structure lines.",
  "support_material_flow",
  "%",
  []
 ],
 [
  "Material",
  "Support Interface Flow",
  "Flow compensation on lines of support roof or floor.",
  "support_interface_material_flow",
  "%",
  []
 ],
 [
  "Material",
  "Support Roof Flow",
  "Flow compensation on support roof lines.",
  "support_roof_material_flow",
  "%",
  []
 ],
 [
  "Material",
  "Support Floor Flow",
  "Flow compensation on support floor lines.",
  "support_bottom_material_flow",
  "%",
  []
 ],
 [
  "Material",
  "Prime Tower Flow",
  "Flow compensation on prime tower lines.",
  "prime_tower_flow",
  "%",
  []
 ],
 [
  "Material",
  "Initial Layer Flow",
  "Flow compensation for the first layer: the amount of material extruded on the initial layer is multiplied by this value.",
  "material_flow_layer_0",
  "%",
  []
 ],
 [
  "Material",
  "Initial Layer Inner Wall Flow",
  "Flow compensation on wall lines for all wall lines except the outermost one, but only for the first layer",
  "wall_x_material_flow_layer_0",
  "%",
  []
 ],
 [
  "Material",
  "Initial Layer Outer Wall Flow",
  "Flow compensation on the outermost wall line of the first layer.",
  "wall_0_material_flow_layer_0",
  "%",
  []
 ],
 [
  "Material",
  "Initial Layer Bottom Flow",
  "Flow compensation on bottom lines of the first layer",
  "skin_material_flow_layer_0",
  "%",
  []
 ],
 [
  "Material",
  "Standby Temperature",
  "The temperature of the nozzle when another nozzle is currently used for printing.",
  "material_standby_temperature",
  "\u00b0C",
  []
 ],
 [
  "Material",
  "Is support material",
  "Is this material typically used as a support material during printing.",
  "material_is_support_material",
  "",
  []
 ],
 [
  "Material",
  "Gradual flow enabled",
  "Enable gradual flow changes. When enabled, the flow is gradually increased/decreased to the target flow. This is useful for printers with a bowden tube where the flow is not immediately changed when the extruder motor starts/stops.",
  "gradual_flow_enabled",
  "",
  []
 ],
 [
  "Material",
  "Gradual flow max acceleration",
  "Maximum acceleration for gradual flow changes",
  "max_flow_acceleration",
  "mm\u00b3/s\u00b2",
  []
 ],
 [
  "Material",
  "Initial layer max flow acceleration",
  "Minimum speed for gradual flow changes for the first layer",
  "layer_0_max_flow_acceleration",
  "mm\u00b3/s\u00b2",
  []
 ],
 [
  "Material",
  "Gradual flow discretisation step size",
  "Duration of each step in the gradual flow change",
  "gradual_flow_discretisation_step_size",
  "s",
  []
 ],
 [
  "Material",
  "Pressure advance factor",
  "Tuning factor for pressure advance, which is meant to synchronize extrusion with motion",
  "material_pressure_advance_factor",
  "",
  []
 ],
 [
  "Material",
  "Material Maximum Flow Rate",
  "Maximum flow rate that the printer can extrude for the material",
  "material_max_flowrate",
  "mm\u00b3/s",
  []
 ],
 [
  "Speed",
  "Print Speed",
  "The speed at which printing happens.",
  "speed_print",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Infill Speed",
  "The speed at which infill is printed.",
  "speed_infill",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Wall Speed",
  "The speed at which the walls are printed.",
  "speed_wall",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Outer Wall Speed",
  "The speed at which the outermost walls are printed. Printing the outer wall at a lower speed improves the final skin quality. However, having a large difference between the inner wall speed and the outer wall speed will affect quality in a negative way.",
  "speed_wall_0",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Inner Wall Speed",
  "The speed at which all inner walls are printed. Printing the inner wall faster than the outer wall will reduce printing time. It works well to set this in between the outer wall speed and the infill speed.",
  "speed_wall_x",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Top Surface Outer Wall Speed",
  "The speed at which the top surface outermost wall is printed.",
  "speed_wall_0_roofing",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Top Surface Inner Wall Speed",
  "The speed at which the top surface inner walls are printed.",
  "speed_wall_x_roofing",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Bottom Surface Outer Wall Speed",
  "The speed at which the bottom surface outermost wall is printed.",
  "speed_wall_0_flooring",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Bottom Surface Inner Wall Speed",
  "The speed at which the bottom surface inner walls are printed.",
  "speed_wall_x_flooring",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Top Surface Skin Speed",
  "The speed at which top surface skin layers are printed.",
  "speed_roofing",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Bottom Surface Skin Speed",
  "The speed at which bottom surface skin layers are printed.",
  "speed_flooring",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Top/Bottom Speed",
  "The speed at which top/bottom layers are printed.",
  "speed_topbottom",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Support Speed",
  "The speed at which the support structure is printed. Printing support at higher speeds can greatly reduce printing time. The surface quality of the support structure is not important since it is removed after printing.",
  "speed_support",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Support Infill Speed",
  "The speed at which the infill of support is printed. Printing the infill at lower speeds improves stability.",
  "speed_support_infill",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Support Interface Speed",
  "The speed at which the roofs and floors of support are printed. Printing them at lower speeds can improve overhang quality.",
  "speed_support_interface",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Support Roof Speed",
  "The speed at which the roofs of support are printed. Printing them at lower speeds can improve overhang quality.",
  "speed_support_roof",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Support Floor Speed",
  "The speed at which the floor of support is printed. Printing it at lower speed can improve adhesion of support on top of your model.",
  "speed_support_bottom",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Prime Tower Speed",
  "The speed at which the prime tower is printed. Printing the prime tower slower can make it more stable when the adhesion between the different filaments is suboptimal.",
  "speed_prime_tower",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Travel Speed",
  "The speed at which travel moves are made.",
  "speed_travel",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Initial Layer Speed",
  "The speed for the initial layer. A lower value is advised to improve adhesion to the build plate. Does not affect the build plate adhesion structures themselves, like brim and raft.",
  "speed_layer_0",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Initial Layer Print Speed",
  "The speed of printing for the initial layer. A lower value is advised to improve adhesion to the build plate.",
  "speed_print_layer_0",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Initial Layer Travel Speed",
  "The speed of travel moves in the initial layer. A lower value is advised to prevent pulling previously printed parts away from the build plate. The value of this setting can automatically be calculated from the ratio between the Travel Speed and the Print Speed.",
  "speed_travel_layer_0",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Skirt/Brim Speed",
  "The speed at which the skirt and brim are printed. Normally this is done at the initial layer speed, but sometimes you might want to print the skirt or brim at a different speed.",
  "skirt_brim_speed",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Z Hop Speed",
  "The speed at which the vertical Z movement is made for Z Hops. This is typically lower than the print speed since the build plate or machine's gantry is harder to move.",
  "speed_z_hop",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Number of Slower Layers",
  "The first few layers are printed slower than the rest of the model, to get better adhesion to the build plate and improve the overall success rate of prints. The speed is gradually increased over these layers.",
  "speed_slowdown_layers",
  "",
  []
 ],
 [
  "Speed",
  "Flow Equalization Ratio",
  "Extrusion width based correction factor on the speed. At 0% the movement speed is kept constant at the Print Speed. At 100% the movement speed is adjusted so that the flow (in mm\u00b3/s) is kept constant, i.e. lines half the normal Line Width are printed twice as fast and lines twice as wide are printed half as fast. A value larger than 100% can help to compensate for the higher pressure required to extrude wide lines.",
  "speed_equalize_flow_width_factor",
  "%",
  []
 ],
 [
  "Speed",
  "Enable Acceleration Control",
  "Enables adjusting the print head acceleration. Increasing the accelerations can reduce printing time at the cost of print quality.",
  "acceleration_enabled",
  "",
  []
 ],
 [
  "Speed",
  "Enable Travel Acceleration",
  "Use a separate acceleration rate for travel moves. If disabled, travel moves will use the acceleration value of the printed line at their destination.",
  "acceleration_travel_enabled",
  "",
  []
 ],
 [
  "Speed",
  "Print Acceleration",
  "The acceleration with which printing happens.",
  "acceleration_print",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Infill Acceleration",
  "The acceleration with which infill is printed.",
  "acceleration_infill",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Wall Acceleration",
  "The acceleration with which the walls are printed.",
  "acceleration_wall",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Outer Wall Acceleration",
  "The acceleration with which the outermost walls are printed.",
  "acceleration_wall_0",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Inner Wall Acceleration",
  "The acceleration with which all inner walls are printed.",
  "acceleration_wall_x",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Top Surface Outer Wall Acceleration",
  "The acceleration with which the top surface outermost walls are printed.",
  "acceleration_wall_0_roofing",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Top Surface Inner Wall Acceleration",
  "The acceleration with which the top surface inner walls are printed.",
  "acceleration_wall_x_roofing",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Bottom Surface Outer Wall Acceleration",
  "The acceleration with which the bottom surface outermost walls are printed.",
  "acceleration_wall_0_flooring",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Bottom Surface Inner Wall Acceleration",
  "The acceleration with which the bottom surface inner walls are printed.",
  "acceleration_wall_x_flooring",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Top Surface Skin Acceleration",
  "The acceleration with which top surface skin layers are printed.",
  "acceleration_roofing",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Bottom Surface Skin Acceleration",
  "The acceleration with which bottom surface skin layers are printed.",
  "acceleration_flooring",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Top/Bottom Acceleration",
  "The acceleration with which top/bottom layers are printed.",
  "acceleration_topbottom",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Support Acceleration",
  "The acceleration with which the support structure is printed.",
  "acceleration_support",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Support Infill Acceleration",
  "The acceleration with which the infill of support is printed.",
  "acceleration_support_infill",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Support Interface Acceleration",
  "The acceleration with which the roofs and floors of support are printed. Printing them at lower acceleration can improve overhang quality.",
  "acceleration_support_interface",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Support Roof Acceleration",
  "The acceleration with which the roofs of support are printed. Printing them at lower acceleration can improve overhang quality.",
  "acceleration_support_roof",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Support Floor Acceleration",
  "The acceleration with which the floors of support are printed. Printing them at lower acceleration can improve adhesion of support on top of your model.",
  "acceleration_support_bottom",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Prime Tower Acceleration",
  "The acceleration with which the prime tower is printed.",
  "acceleration_prime_tower",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Travel Acceleration",
  "The acceleration with which travel moves are made.",
  "acceleration_travel",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Initial Layer Acceleration",
  "The acceleration for the initial layer.",
  "acceleration_layer_0",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Initial Layer Print Acceleration",
  "The acceleration during the printing of the initial layer.",
  "acceleration_print_layer_0",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Initial Layer Travel Acceleration",
  "The acceleration for travel moves in the initial layer.",
  "acceleration_travel_layer_0",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Skirt/Brim Acceleration",
  "The acceleration with which the skirt and brim are printed. Normally this is done with the initial layer acceleration, but sometimes you might want to print the skirt or brim at a different acceleration.",
  "acceleration_skirt_brim",
  "mm/s\u00b2",
  []
 ],
 [
  "Speed",
  "Enable Jerk Control",
  "Enables adjusting the jerk of print head when the velocity in the X or Y axis changes. Increasing the jerk can reduce printing time at the cost of print quality.",
  "jerk_enabled",
  "",
  []
 ],
 [
  "Speed",
  "Enable Travel Jerk",
  "Use a separate jerk rate for travel moves. If disabled, travel moves will use the jerk value of the printed line at their destination.",
  "jerk_travel_enabled",
  "",
  []
 ],
 [
  "Speed",
  "Print Jerk",
  "The maximum instantaneous velocity change of the print head.",
  "jerk_print",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Infill Jerk",
  "The maximum instantaneous velocity change with which infill is printed.",
  "jerk_infill",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Wall Jerk",
  "The maximum instantaneous velocity change with which the walls are printed.",
  "jerk_wall",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Outer Wall Jerk",
  "The maximum instantaneous velocity change with which the outermost walls are printed.",
  "jerk_wall_0",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Inner Wall Jerk",
  "The maximum instantaneous velocity change with which all inner walls are printed.",
  "jerk_wall_x",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Top Surface Outer Wall Jerk",
  "The maximum instantaneous velocity change with which the top surface outermost walls are printed.",
  "jerk_wall_0_roofing",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Top Surface Inner Wall Jerk",
  "The maximum instantaneous velocity change with which the top surface inner walls are printed.",
  "jerk_wall_x_roofing",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Bottom Surface Outer Wall Jerk",
  "The maximum instantaneous velocity change with which the bottom surface outermost walls are printed.",
  "jerk_wall_0_flooring",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Bottom Surface Inner Wall Jerk",
  "The maximum instantaneous velocity change with which the bottom surface inner walls are printed.",
  "jerk_wall_x_flooring",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Top Surface Skin Jerk",
  "The maximum instantaneous velocity change with which top surface skin layers are printed.",
  "jerk_roofing",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Bottom Surface Skin Jerk",
  "The maximum instantaneous velocity change with which bottom surface skin layers are printed.",
  "jerk_flooring",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Top/Bottom Jerk",
  "The maximum instantaneous velocity change with which top/bottom layers are printed.",
  "jerk_topbottom",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Support Jerk",
  "The maximum instantaneous velocity change with which the support structure is printed.",
  "jerk_support",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Support Infill Jerk",
  "The maximum instantaneous velocity change with which the infill of support is printed.",
  "jerk_support_infill",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Support Interface Jerk",
  "The maximum instantaneous velocity change with which the roofs and floors of support are printed.",
  "jerk_support_interface",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Support Roof Jerk",
  "The maximum instantaneous velocity change with which the roofs of support are printed.",
  "jerk_support_roof",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Support Floor Jerk",
  "The maximum instantaneous velocity change with which the floors of support are printed.",
  "jerk_support_bottom",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Prime Tower Jerk",
  "The maximum instantaneous velocity change with which the prime tower is printed.",
  "jerk_prime_tower",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Travel Jerk",
  "The maximum instantaneous velocity change with which travel moves are made.",
  "jerk_travel",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Initial Layer Jerk",
  "The print maximum instantaneous velocity change for the initial layer.",
  "jerk_layer_0",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Initial Layer Print Jerk",
  "The maximum instantaneous velocity change during the printing of the initial layer.",
  "jerk_print_layer_0",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Initial Layer Travel Jerk",
  "The acceleration for travel moves in the initial layer.",
  "jerk_travel_layer_0",
  "mm/s",
  []
 ],
 [
  "Speed",
  "Skirt/Brim Jerk",
  "The maximum instantaneous velocity change with which the skirt and brim are printed.",
  "jerk_skirt_brim",
  "mm/s",
  []
 ],
 [
  "Travel",
  "Enable Retraction",
  "Retract the filament when the nozzle is moving over a non-printed area.",
  "retraction_enable",
  "",
  []
 ],
 [
  "Travel",
  "Retract at Layer Change",
  "Retract the filament when the nozzle is moving to the next layer.",
  "retract_at_layer_change",
  "",
  []
 ],
 [
  "Travel",
  "Retraction Distance",
  "The length of material retracted during a retraction move.",
  "retraction_amount",
  "mm",
  []
 ],
 [
  "Travel",
  "Retraction Speed",
  "The speed at which the filament is retracted and primed during a retraction move.",
  "retraction_speed",
  "mm/s",
  []
 ],
 [
  "Travel",
  "Retraction Retract Speed",
  "The speed at which the filament is retracted during a retraction move.",
  "retraction_retract_speed",
  "mm/s",
  []
 ],
 [
  "Travel",
  "Retraction Prime Speed",
  "The speed at which the filament is primed during a retraction move.",
  "retraction_prime_speed",
  "mm/s",
  []
 ],
 [
  "Travel",
  "Retraction Extra Prime Amount",
  "Some material can ooze away during a travel move, which can be compensated for here.",
  "retraction_extra_prime_amount",
  "mm\u00b3",
  []
 ],
 [
  "Travel",
  "Retraction Minimum Travel",
  "The minimum distance of travel needed for a retraction to happen at all. This helps to get fewer retractions in a small area.",
  "retraction_min_travel",
  "mm",
  []
 ],
 [
  "Travel",
  "Maximum Retraction Count",
  "This setting limits the number of retractions occurring within the minimum extrusion distance window. Further retractions within this window will be ignored. This avoids retracting repeatedly on the same piece of filament, as that can flatten the filament and cause grinding issues.",
  "retraction_count_max",
  "",
  []
 ],
 [
  "Travel",
  "Minimum Extrusion Distance Window",
  "The window in which the maximum retraction count is enforced. This value should be approximately the same as the retraction distance, so that effectively the number of times a retraction passes the same patch of material is limited.",
  "retraction_extrusion_window",
  "mm",
  []
 ],
 [
  "Travel",
  "Combing Mode",
  "Combing keeps the nozzle within already printed areas when traveling. This results in slightly longer travel moves but reduces the need for retractions. If combing is off, the material will retract and the nozzle moves in a straight line to the next point. It is also possible to avoid combing over top/bottom skin areas or to only comb within the infill.",
  "retraction_combing",
  "",
  [
   "Off",
   "All",
   "Not on Outer Surface",
   "Not in Skin",
   "Within Infill"
  ]
 ],
 [
  "Travel",
  "Max Comb Distance With No Retract",
  "When greater than zero, combing travel moves that are longer than this distance will use retraction. If set to zero, there is no maximum and combing moves will not use retraction.",
  "retraction_combing_max_distance",
  "mm",
  []
 ],
 [
  "Travel",
  "Inside Travel Avoid Distance",
  "The distance between the nozzle and outer walls when travelling inside a model.",
  "retraction_combing_avoid_distance",
  "mm",
  []
 ],
 [
  "Travel",
  "Retract Before Outer Wall",
  "<html>Retraction behavior when moving to the start of an outer wall:<ul><li><b>Automatic:</b> Retraction will be calculated according to other settings</li><li><b>Always:</b> All the travel moves to outer walls will be retracted</li><li><b>Never:</b> All the travel moves to outer walls will <b>not</b> be retracted</li><li><b>From infill unretracted:</b> The travel move from an infill area to an outer wall will be unretracted, others will use automatic</li></ul></html>",
  "travel_retract_before_outer_wall",
  "",
  [
   "Automatic",
   "Always",
   "Never",
   "From infill unretracted"
  ]
 ],
 [
  "Travel",
  "Avoid Printed Parts When Traveling",
  "The nozzle avoids already printed parts when traveling. This option is only available when combing is enabled.",
  "travel_avoid_other_parts",
  "",
  []
 ],
 [
  "Travel",
  "Avoid Supports When Traveling",
  "The nozzle avoids already printed supports when traveling. This option is only available when combing is enabled.",
  "travel_avoid_supports",
  "",
  []
 ],
 [
  "Travel",
  "Travel Avoid Distance",
  "The distance between the nozzle and already printed parts when avoiding during travel moves.",
  "travel_avoid_distance",
  "mm",
  []
 ],
 [
  "Travel",
  "Layer Start at Z Seam",
  "Start printing at the Z seam position.",
  "layer_start_at_z_seam",
  "",
  []
 ],
 [
  "Travel",
  "Layer Start X",
  "The X coordinate of the position near where to find the part to start printing each layer.",
  "layer_start_x",
  "mm",
  []
 ],
 [
  "Travel",
  "Layer Start Y",
  "The Y coordinate of the position near where to find the part to start printing each layer.",
  "layer_start_y",
  "mm",
  []
 ],
 [
  "Travel",
  "Z Hop When Retracted",
  "Whenever a retraction is done, the build plate is lowered to create clearance between the nozzle and the print. It prevents the nozzle from hitting the print during travel moves, reducing the chance to knock the print from the build plate.",
  "retraction_hop_enabled",
  "",
  []
 ],
 [
  "Travel",
  "Z Hop Only Over Printed Parts",
  "Only perform a Z Hop when moving over printed parts which cannot be avoided by horizontal motion by Avoid Printed Parts when Traveling.",
  "retraction_hop_only_when_collides",
  "",
  []
 ],
 [
  "Travel",
  "Z Hop Height",
  "The height difference when performing a Z Hop.",
  "retraction_hop",
  "mm",
  []
 ],
 [
  "Travel",
  "Z Hop After Extruder Switch",
  "After the machine switched from one extruder to the other, the build plate is lowered to create clearance between the nozzle and the print. This prevents the nozzle from leaving oozed material on the outside of a print.",
  "retraction_hop_after_extruder_switch",
  "",
  []
 ],
 [
  "Travel",
  "Z Hop After Extruder Switch Height",
  "The height difference when performing a Z Hop after extruder switch.",
  "retraction_hop_after_extruder_switch_height",
  "mm",
  []
 ],
 [
  "Cooling",
  "Enable Print Cooling",
  "Enables the print cooling fans while printing. The fans improve print quality on layers with short layer times and bridging / overhangs.",
  "cool_fan_enabled",
  "",
  []
 ],
 [
  "Cooling",
  "Build Volume Fan Speed at Height",
  "The height at which the fans spin on regular fan speed. At the layers below the fan speed gradually increases from Initial Fan Speed to Regular Fan Speed.",
  "build_fan_full_at_height",
  "mm",
  []
 ],
 [
  "Cooling",
  "Build Volume Fan Speed at Layer",
  "The layer at which the build-volume fans spin on full fan speed. This value is calculated and rounded to a whole number.",
  "build_fan_full_layer",
  "",
  []
 ],
 [
  "Cooling",
  "Initial Layers Build Volume Fan Speed",
  "The fan speed (as a percentage) for the auxiliary or build-volume fan, that is set until the layer specified at 'Build Volume Fan Speed at Layer' is reached. After that, the speed is set by 'Build Volume Fan Speed' instead (so not this 'Initial Layers' one).",
  "build_volume_fan_speed_0",
  "%",
  []
 ],
 [
  "Cooling",
  "Build Volume Fan Speed",
  "The fan speed (as a percentage) for the auxiliary or build-volume fan, that is set from the moment that the layer specified at 'Build Volume Fan Speed at Layer' is reached and onwards. Before that, the speed is set by 'Initial Layers Build Volume Fan Speed' instead.",
  "build_volume_fan_speed",
  "%",
  []
 ],
 [
  "Cooling",
  "Fan Speed",
  "The speed at which the print cooling fans spin.",
  "cool_fan_speed",
  "%",
  []
 ],
 [
  "Cooling",
  "Regular Fan Speed",
  "The speed at which the fans spin before hitting the threshold. When a layer prints faster than the threshold, the fan speed gradually inclines towards the maximum fan speed.",
  "cool_fan_speed_min",
  "%",
  []
 ],
 [
  "Cooling",
  "Maximum Fan Speed",
  "The speed at which the fans spin on the minimum layer time. The fan speed gradually increases between the regular fan speed and maximum fan speed when the threshold is hit.",
  "cool_fan_speed_max",
  "%",
  []
 ],
 [
  "Cooling",
  "Regular/Maximum Fan Speed Threshold",
  "The layer time which sets the threshold between regular fan speed and maximum fan speed. Layers that print slower than this time use regular fan speed. For faster layers the fan speed gradually increases towards the maximum fan speed.",
  "cool_min_layer_time_fan_speed_max",
  "s",
  []
 ],
 [
  "Cooling",
  "Initial Fan Speed",
  "The speed at which the fans spin at the start of the print. In subsequent layers the fan speed is gradually increased up to the layer corresponding to Regular Fan Speed at Height.",
  "cool_fan_speed_0",
  "%",
  []
 ],
 [
  "Cooling",
  "Regular Fan Speed at Height",
  "The height at which the fans spin on regular fan speed. At the layers below the fan speed gradually increases from Initial Fan Speed to Regular Fan Speed.",
  "cool_fan_full_at_height",
  "mm",
  []
 ],
 [
  "Cooling",
  "Regular Fan Speed at Layer",
  "The layer at which the fans spin on regular fan speed. If regular fan speed at height is set, this value is calculated and rounded to a whole number.",
  "cool_fan_full_layer",
  "",
  []
 ],
 [
  "Cooling",
  "Minimum Layer Time",
  "The minimum time spent in a layer. This forces the printer to slow down, to at least spend the time set here in one layer. This allows the printed material to cool down properly before printing the next layer. Layers may still take shorter than the minimal layer time if Lift Head is disabled and if the Minimum Speed would otherwise be violated.",
  "cool_min_layer_time",
  "s",
  []
 ],
 [
  "Cooling",
  "Minimum Speed",
  "The minimum print speed, despite slowing down due to the minimum layer time. When the printer would slow down too much, the pressure in the nozzle would be too low and result in bad print quality.",
  "cool_min_speed",
  "mm/s",
  []
 ],
 [
  "Cooling",
  "Lift Head",
  "When the minimum speed is hit because of minimum layer time, lift the head away from the print and wait the extra time until the minimum layer time is reached.",
  "cool_lift_head",
  "",
  []
 ],
 [
  "Cooling",
  "Small Layer Printing Temperature",
  "Gradually reduce to this temperature when printing at reduced speeds because of minimum layer time.",
  "cool_min_temperature",
  "\u00b0C",
  []
 ],
 [
  "Cooling",
  "Cooling during extruder switch",
  "<html>Whether to activate the cooling fans during a nozzle switch. This can help reducing oozing by cooling the nozzle faster:<ul><li><b>Unchanged:</b> keep the fans as they were previously</li><li><b>Only last extruder:</b> turn on the fan of the last used extruder, but turn the others off (if any). This is useful if you have completely separate extruders.</li><li><b>All fans:</b> turn on all fans during nozzle switch. This is useful if you have a single cooling fan, or multiple fans that stay close to each other.</li></ul></html>",
  "cool_during_extruder_switch",
  "",
  [
   "Unchanged",
   "Only last extruder",
   "All fans"
  ]
 ],
 [
  "Support",
  "Generate Support",
  "Generate structures to support parts of the model which have overhangs. Without these structures, such parts would collapse during printing.",
  "support_enable",
  "",
  []
 ],
 [
  "Support",
  "Support Extruder",
  "The extruder train to use for printing the support. This is used in multi-extrusion.",
  "support_extruder_nr",
  "",
  []
 ],
 [
  "Support",
  "Support Infill Extruder",
  "The extruder train to use for printing the infill of the support. This is used in multi-extrusion.",
  "support_infill_extruder_nr",
  "",
  []
 ],
 [
  "Support",
  "First Layer Support Extruder",
  "The extruder train to use for printing the first layer of support infill. This is used in multi-extrusion.",
  "support_extruder_nr_layer_0",
  "",
  []
 ],
 [
  "Support",
  "Support Interface Extruder",
  "The extruder train to use for printing the roofs and floors of the support. This is used in multi-extrusion.",
  "support_interface_extruder_nr",
  "",
  []
 ],
 [
  "Support",
  "Support Roof Extruder",
  "The extruder train to use for printing the roofs of the support. This is used in multi-extrusion.",
  "support_roof_extruder_nr",
  "",
  []
 ],
 [
  "Support",
  "Support Floor Extruder",
  "The extruder train to use for printing the floors of the support. This is used in multi-extrusion.",
  "support_bottom_extruder_nr",
  "",
  []
 ],
 [
  "Support",
  "Support Structure",
  "Chooses between the techniques available to generate support. \"Normal\" support creates a support structure directly below the overhanging parts and drops those areas straight down. \"Tree\" support creates branches towards the overhanging areas that support the model on the tips of those branches, and allows the branches to crawl around the model to support it from the build plate as much as possible.",
  "support_structure",
  "",
  [
   "Normal",
   "Tree"
  ]
 ],
 [
  "Support",
  "Maximum Branch Angle",
  "The maximum angle of the branches while they grow around the model. Use a lower angle to make them more vertical and more stable. Use a higher angle to be able to have more reach.",
  "support_tree_angle",
  "\u00b0",
  []
 ],
 [
  "Support",
  "Branch Diameter",
  "The diameter of the thinnest branches of tree support. Thicker branches are more sturdy. Branches towards the base will be thicker than this.",
  "support_tree_branch_diameter",
  "mm",
  []
 ],
 [
  "Support",
  "Trunk Diameter",
  "The diameter of the widest branches of tree support. A thicker trunk is more sturdy; a thinner trunk takes up less space on the build plate.",
  "support_tree_max_diameter",
  "mm",
  []
 ],
 [
  "Support",
  "Branch Diameter Angle",
  "The angle of the branches' diameter as they gradually become thicker towards the bottom. An angle of 0 will cause the branches to have uniform thickness over their length. A bit of an angle can increase stability of the tree support.",
  "support_tree_branch_diameter_angle",
  "\u00b0",
  []
 ],
 [
  "Support",
  "Branch Smoothing Layers",
  "The positions of the tree support branches will be adjusted to smooth them over the specified number of layers using a rolling window average. This improves inter-layer adhesion and sturdiness, but an excessively high value may cause the structure to bend too close to the model or compromise its integrity.",
  "support_tree_smooth_layers",
  "",
  []
 ],
 [
  "Support",
  "Support Z Seam Away from Model",
  "Manage the spatial relationship between the z seam of the support structure and the actual 3D model. This control is crucial as it allows users to ensure the seamless removal of support structures post-printing, without inflicting damage or leaving marks on the printed model.",
  "support_z_seam_away_from_model",
  "",
  []
 ],
 [
  "Support",
  "Min Z Seam Distance from Model",
  "The distance between the model and its support structure at the z-axis seam.",
  "support_z_seam_min_distance",
  "mm",
  []
 ],
 [
  "Support",
  "Support Placement",
  "Adjusts the placement of the support structures. The placement can be set to touching build plate or everywhere. When set to everywhere the support structures will also be printed on the model.",
  "support_type",
  "",
  [
   "Touching Buildplate",
   "Everywhere"
  ]
 ],
 [
  "Support",
  "Preferred Branch Angle",
  "The preferred angle of the branches, when they do not have to avoid the model. Use a lower angle to make them more vertical and more stable. Use a higher angle for branches to merge faster.",
  "support_tree_angle_slow",
  "\u00b0",
  []
 ],
 [
  "Support",
  "Diameter Increase To Model",
  "The most the diameter of a branch that has to connect to the model may increase by merging with branches that could reach the buildplate. Increasing this reduces print time, but increases the area of support that rests on model",
  "support_tree_max_diameter_increase_by_merges_when_support_to_model",
  "mm",
  []
 ],
 [
  "Support",
  "Minimum Height To Model",
  "How tall a branch has to be if it is placed on the model. Prevents small blobs of support. This setting is ignored when a branch is supporting a support roof.",
  "support_tree_min_height_to_model",
  "mm",
  []
 ],
 [
  "Support",
  "Initial Layer Diameter",
  "Diameter every branch tries to achieve when reaching the buildplate. Improves bed adhesion.",
  "support_tree_bp_diameter",
  "mm",
  []
 ],
 [
  "Support",
  "Branch Density",
  "Adjusts the density of the support structure used to generate the tips of the branches. A higher value results in better overhangs, but the supports are harder to remove. Use Support Roof for very high values or ensure support density is similarly high at the top.",
  "support_tree_top_rate",
  "%",
  []
 ],
 [
  "Support",
  "Tip Diameter",
  "The diameter of the top of the tip of the branches of tree support.",
  "support_tree_tip_diameter",
  "mm",
  []
 ],
 [
  "Support",
  "Limit Branch Reach",
  "Limit how far each branch should travel from the point it supports. This can make the support more sturdy, but will increase the amount of branches (and because of that material usage/print time)",
  "support_tree_limit_branch_reach",
  "",
  []
 ],
 [
  "Support",
  "Optimal Branch Range",
  "A recomendation to how far branches can move from the points they support. Branches can violate this value to reach their destination (buildplate or a flat part of the model). Lowering this value will make the support more sturdy, but increase the amount of branches (and because of that material usage/print time) ",
  "support_tree_branch_reach_limit",
  "mm",
  []
 ],
 [
  "Support",
  "Rest Preference",
  "The preferred placement of the support structures. If structures can't be placed at the preferred location, they will be place elsewhere, even if that means placing them on the model.",
  "support_tree_rest_preference",
  "",
  [
   "On buildplate when possible",
   "On model if required"
  ]
 ],
 [
  "Support",
  "Support Overhang Angle",
  "The minimum angle of overhangs for which support is added. At a value of 0\u00b0 all overhangs are supported, 90\u00b0 will not provide any support.",
  "support_angle",
  "\u00b0",
  []
 ],
 [
  "Support",
  "Support Pattern",
  "The pattern of the support structures of the print. The different options available result in sturdy or easy to remove support.",
  "support_pattern",
  "",
  [
   "Lines",
   "Grid",
   "Triangles",
   "Concentric",
   "Zig Zag",
   "Cross",
   "Gyroid",
   "Lightning",
   "Honeycomb",
   "Octagon"
  ]
 ],
 [
  "Support",
  "Support Wall Line Count",
  "The number of walls with which to surround support infill. Adding a wall can make support print more reliably and can support overhangs better, but increases print time and material used.",
  "support_wall_count",
  "",
  []
 ],
 [
  "Support",
  "Support Wall Thickness",
  "The thickness the walls with which to surround support infill. Adding a wall can make support print more reliably and can support overhangs better, but increases print time and material used.",
  "support_wall_thickness",
  "mm",
  []
 ],
 [
  "Support",
  "Support Enlarged Wall Thickness",
  "The thickness of the walls with which to surround the support infill, when adhesion with the above/below layer is very low. Using larger or extra walls in this case will improve adhesion and make the branch sturdier.",
  "support_enlarged_wall_thickness",
  "mm",
  []
 ],
 [
  "Support",
  "Support Wall Unenlarged Bottom Layers",
  "Number of layers, counted from the build-plate, where support-walls will use the non-enlarged support wall thickness (not accounting for line-width smoothing).",
  "support_wall_thickness_bottom_layers",
  "",
  []
 ],
 [
  "Support",
  "Support Wall Unenlarged Top Layers",
  "Number of layers, counted from the closest tip of the branches downwards, where support-walls will use the non-enlarged support wall thickness (not accounting for line-width smoothing).",
  "support_wall_thickness_top_layers",
  "",
  []
 ],
 [
  "Support",
  "Support Wall Smooth Layer Width",
  "Number of layers where the support wall line width transition is smoothed out over. (This may still create jumps when one area splits off from the other though.)",
  "support_wall_thickness_layer_smooth",
  "",
  []
 ],
 [
  "Support",
  "Support Infill Line Multiplier",
  "Convert each support infill line to this many lines. The extra lines do not cross over each other, but avoid each other. This makes the infill stiffer, but increases print time and material usage.",
  "support_infill_multiplier",
  "",
  []
 ],
 [
  "Support",
  "Support Interface Wall Line Count",
  "The number of walls with which to surround support interface. Adding a wall can make support print more reliably and can support overhangs better, but increases print time and material used.",
  "support_interface_wall_count",
  "",
  []
 ],
 [
  "Support",
  "Support Roof Wall Line Count",
  "The number of walls with which to surround support interface roof. Adding a wall can make support print more reliably and can support overhangs better, but increases print time and material used.",
  "support_roof_wall_count",
  "",
  []
 ],
 [
  "Support",
  "Support Bottom Wall Line Count",
  "The number of walls with which to surround support interface floor. Adding a wall can make support print more reliably and can support overhangs better, but increases print time and material used.",
  "support_bottom_wall_count",
  "",
  []
 ],
 [
  "Support",
  "Support Lightning Angle",
  "Determines when a lightning infill layer has to support anything above it. Measured in the angle given the thickness of a layer.",
  "support_lightning_angle",
  "\u00b0",
  []
 ],
 [
  "Support",
  "Support Lightning Overhang Angle",
  "Determines when a lightning infill layer has to support the lines above it. Measured in the angle given the thickness.",
  "support_lightning_overhang_angle",
  "\u00b0",
  []
 ],
 [
  "Support",
  "Support Lightning Prune Angle",
  "The endpoints of infill lines are shortened to save on material. This setting is the angle of overhang of the endpoints of these lines.",
  "support_lightning_prune_angle",
  "\u00b0",
  []
 ],
 [
  "Support",
  "Support Lightning Straightening Angle",
  "The infill lines are straightened out to save on printing time. This is the maximum angle of overhang allowed across the length of the infill line.",
  "support_lightning_straightening_angle",
  "\u00b0",
  []
 ],
 [
  "Support",
  "Connect Support Lines",
  "Connect the ends of the support lines together. Enabling this setting can make your support more sturdy and reduce underextrusion, but it will cost more material.",
  "zig_zaggify_support",
  "",
  []
 ],
 [
  "Support",
  "Connect Support ZigZags",
  "Connect the ZigZags. This will increase the strength of the zig zag support structure.",
  "support_connect_zigzags",
  "",
  []
 ],
 [
  "Support",
  "Support Density",
  "Adjusts the density of the support structure. A higher value results in better overhangs, but the supports are harder to remove.",
  "support_infill_rate",
  "%",
  []
 ],
 [
  "Support",
  "Support Line Distance",
  "Distance between the printed support structure lines. This setting is calculated by the support density.",
  "support_line_distance",
  "mm",
  []
 ],
 [
  "Support",
  "Initial Layer Support Line Distance",
  "Distance between the printed initial layer support structure lines. This setting is calculated by the support density.",
  "support_initial_layer_line_distance",
  "mm",
  []
 ],
 [
  "Support",
  "Support Infill Density Multiplier Initial Layer",
  "Multiplier for the infill on the initial layers of the support. Increasing this may help for bed adhesion.",
  "support_infill_density_multiplier_initial_layer",
  "",
  []
 ],
 [
  "Support",
  "Support Infill Line Directions",
  "A list of integer line directions to use. Elements from the list are used sequentially as the layers progress and when the end of the list is reached, it starts at the beginning again. The list items are separated by commas and the whole list is contained in square brackets. Default is an empty list which means use the default angle 0 degrees.",
  "support_infill_angles",
  "",
  []
 ],
 [
  "Support",
  "Enable Inner Support Base",
  "Generate a base within the support infill regions of the first layers. Enabling this setting increases the adhesion of support to the build plate.",
  "support_brim_enable",
  "",
  []
 ],
 [
  "Support",
  "Enable Outer Support Base",
  "Generate a base around the support infill regions of the first layers. Enabling this setting increases the adhesion of support to the build plate.",
  "support_outer_brim_enable",
  "",
  []
 ],
 [
  "Support",
  "Support Inner Brim Width",
  "The width of the brim to print inside the support, on the first layer. A larger brim enhances adhesion to the build plate, at the cost of some extra material.",
  "support_brim_width",
  "mm",
  []
 ],
 [
  "Support",
  "Support Inner Brim Line Count",
  "The number of lines used for the support inside brim. More brim lines enhance adhesion to the build plate, at the cost of some extra material.",
  "support_brim_line_count",
  "",
  []
 ],
 [
  "Support",
  "Minimum hole area in brim support",
  "Holes in the support brim that have an area less than this value will be filtered out, resulting in a more consistent brim. Set to 0 to have a fully generated support brim",
  "support_brim_minimum_hole_area",
  "mm\u00b2",
  []
 ],
 [
  "Support",
  "Support Base Height",
  "The height of the support base. Increasing this value will result in a sturdier support because the base will be wider. If this setting is too low, the supports will not have a sturdy base.",
  "support_base_height",
  "mm",
  []
 ],
 [
  "Support",
  "Support Inside Base Height",
  "The height of the inside support base. Increasing this value will result in a sturdier support because the base will be thicker. If this setting is too low, the supports will not have a sturdy base.",
  "support_inside_base_height",
  "mm",
  []
 ],
 [
  "Support",
  "Support Outside Base Height",
  "The height of the outside support base. Increasing this value will result in a sturdier support because the base will be thicker. If this setting is too low, the supports will not have a sturdy base.",
  "support_outside_base_height",
  "mm",
  []
 ],
 [
  "Support",
  "Support Base Width",
  "The width of the support base. Increasing this value will result in a sturdier support because the base will be wider. If this setting is too low, the supports will not have a sturdy base.",
  "support_base_width",
  "mm",
  []
 ],
 [
  "Support",
  "Support Base Inside Width",
  "The width of the inside support base. Increasing this value will result in a sturdier support. If this setting is too low, the supports will not have a sturdy inside base.",
  "support_base_inside_width",
  "mm",
  []
 ],
 [
  "Support",
  "Support Base Outside Width",
  "The width of the outside support base. Increasing this value will result in a sturdier support because the base will be wider. If this setting is too low, the supports will not have a sturdy base.",
  "support_base_outside_width",
  "mm",
  []
 ],
 [
  "Support",
  "Support Base Slope",
  "The magnitude factor used for the slope of the support base. If you increase this value, the base will become slimmer. If you decrease it, the base will become thicker.",
  "support_base_curve_magnitude",
  "",
  []
 ],
 [
  "Support",
  "Support Inside Base Slope",
  "The magnitude factor used for the slope of the inside support base. If you increase this value, the base will become slimmer. If you decrease it, the base will become thicker.",
  "support_inside_base_curve_magnitude",
  "",
  []
 ],
 [
  "Support",
  "Support Outside Base Slope",
  "The magnitude factor used for the slope of the outside support base. If you increase this value, the base will become slimmer. If you decrease it, the base will become thicker.",
  "support_outside_base_curve_magnitude",
  "",
  []
 ],
 [
  "Support",
  "Support Z Distance",
  "Distance from the top/bottom of the support structure to the print. This gap provides clearance to remove the supports after the model is printed. The topmost support layer below the model might be a fraction of regular layers.",
  "support_z_distance",
  "mm",
  []
 ],
 [
  "Support",
  "Support Top Distance",
  "Distance from the top of the support to the print.",
  "support_top_distance",
  "mm",
  []
 ],
 [
  "Support",
  "Support Bottom Distance",
  "Distance from the print to the bottom of the support. Note that this is rounded up to the next layer height.",
  "support_bottom_distance",
  "mm",
  []
 ],
 [
  "Support",
  "Support X/Y Distance",
  "Distance of the support structure from the print in the X/Y directions.",
  "support_xy_distance",
  "mm",
  []
 ],
 [
  "Support",
  "Support Distance Priority",
  "Whether the Support X/Y Distance overrides the Support Z Distance or vice versa. When X/Y overrides Z the X/Y distance can push away the support from the model, influencing the actual Z distance to the overhang. We can disable this by not applying the X/Y distance around overhangs.",
  "support_xy_overrides_z",
  "",
  [
   "X/Y overrides Z",
   "Z overrides X/Y"
  ]
 ],
 [
  "Support",
  "Minimum Support X/Y Distance",
  "Distance of the support structure from the overhang in the X/Y directions.",
  "support_xy_distance_overhang",
  "mm",
  []
 ],
 [
  "Support",
  "Support Stair Step Height",
  "The height of the steps of the stair-like bottom of support resting on the model. A low value makes the support harder to remove, but too high values can lead to unstable support structures. Set to zero to turn off the stair-like behaviour.",
  "support_bottom_stair_step_height",
  "mm",
  []
 ],
 [
  "Support",
  "Support Stair Step Maximum Width",
  "The maximum width of the steps of the stair-like bottom of support resting on the model. A low value makes the support harder to remove, but too high values can lead to unstable support structures.",
  "support_bottom_stair_step_width",
  "mm",
  []
 ],
 [
  "Support",
  "Support Stair Step Minimum Slope Angle",
  "The minimum slope of the area for stair-stepping to take effect. Low values should make support easier to remove on shallower slopes, but really low values may result in some very counter-intuitive results on other parts of the model.",
  "support_bottom_stair_step_min_slope",
  "\u00b0",
  []
 ],
 [
  "Support",
  "Support Join Distance",
  "The maximum distance between support structures in the X/Y directions. When separate structures are closer together than this value, the structures merge into one.",
  "support_join_distance",
  "mm",
  []
 ],
 [
  "Support",
  "Support Horizontal Expansion",
  "Amount of offset applied to all support polygons in each layer. Positive values can smooth out the support areas and result in more sturdy support.",
  "support_offset",
  "mm",
  []
 ],
 [
  "Support",
  "Support Infill Layer Thickness",
  "The thickness per layer of support infill material. This value should always be a multiple of the layer height and is otherwise rounded.",
  "support_infill_sparse_thickness",
  "mm",
  []
 ],
 [
  "Support",
  "Gradual Support Infill Steps",
  "Number of times to reduce the support infill density by half when getting further below top surfaces. Areas which are closer to top surfaces get a higher density, up to the Support Infill Density.",
  "gradual_support_infill_steps",
  "",
  []
 ],
 [
  "Support",
  "Gradual Support Infill Step Height",
  "The height of support infill of a given density before switching to half the density.",
  "gradual_support_infill_step_height",
  "mm",
  []
 ],
 [
  "Support",
  "Minimum Support Area",
  "Minimum area size for support polygons. Polygons which have an area smaller than this value will not be generated.",
  "minimum_support_area",
  "mm\u00b2",
  []
 ],
 [
  "Support",
  "Enable Support Interface",
  "Generate a dense interface between the model and the support. This will create a skin at the top of the support on which the model is printed and at the bottom of the support, where it rests on the model.",
  "support_interface_enable",
  "",
  []
 ],
 [
  "Support",
  "Enable Support Roof",
  "Generate a dense slab of material between the top of support and the model. This will create a skin between the model and support.",
  "support_roof_enable",
  "",
  []
 ],
 [
  "Support",
  "Enable Support Floor",
  "Generate a dense slab of material between the bottom of the support and the model. This will create a skin between the model and support.",
  "support_bottom_enable",
  "",
  []
 ],
 [
  "Support",
  "Support Interface Thickness",
  "The thickness of the interface of the support where it touches with the model on the bottom or the top.",
  "support_interface_height",
  "mm",
  []
 ],
 [
  "Support",
  "Support Roof Thickness",
  "The thickness of the support roofs. This controls the amount of dense layers at the top of the support on which the model rests.",
  "support_roof_height",
  "mm",
  []
 ],
 [
  "Support",
  "Support Floor Thickness",
  "The thickness of the support floors. This controls the number of dense layers that are printed on top of places of a model on which support rests.",
  "support_bottom_height",
  "mm",
  []
 ],
 [
  "Support",
  "Support Interface Density",
  "Adjusts the density of the roofs and floors of the support structure. A higher value results in better overhangs, but the supports are harder to remove.",
  "support_interface_density",
  "%",
  []
 ],
 [
  "Support",
  "Support Roof Density",
  "The density of the roofs of the support structure. A higher value results in better overhangs, but the supports are harder to remove.",
  "support_roof_density",
  "%",
  []
 ],
 [
  "Support",
  "Support Roof Line Distance",
  "Distance between the printed support roof lines. This setting is calculated by the Support Roof Density, but can be adjusted separately.",
  "support_roof_line_distance",
  "mm",
  []
 ],
 [
  "Support",
  "Support Floor Density",
  "The density of the floors of the support structure. A higher value results in better adhesion of the support on top of the model.",
  "support_bottom_density",
  "%",
  []
 ],
 [
  "Support",
  "Support Floor Line Distance",
  "Distance between the printed support floor lines. This setting is calculated by the Support Floor Density, but can be adjusted separately.",
  "support_bottom_line_distance",
  "mm",
  []
 ],
 [
  "Support",
  "Support Interface Pattern",
  "The pattern with which the interface of the support with the model is printed.",
  "support_interface_pattern",
  "",
  [
   "Lines",
   "Grid",
   "Triangles",
   "Concentric",
   "Zig Zag"
  ]
 ],
 [
  "Support",
  "Support Roof Pattern",
  "The pattern with which the roofs of the support are printed.",
  "support_roof_pattern",
  "",
  [
   "Lines",
   "Grid",
   "Triangles",
   "Concentric",
   "Zig Zag"
  ]
 ],
 [
  "Support",
  "Support Floor Pattern",
  "The pattern with which the floors of the support are printed.",
  "support_bottom_pattern",
  "",
  [
   "Lines",
   "Grid",
   "Triangles",
   "Concentric",
   "Zig Zag"
  ]
 ],
 [
  "Support",
  "Minimum Support Interface Area",
  "Minimum area size for support interface polygons. Polygons which have an area smaller than this value will be printed as normal support.",
  "minimum_interface_area",
  "mm\u00b2",
  []
 ],
 [
  "Support",
  "Minimum Support Roof Area",
  "Minimum area size for the roofs of the support. Polygons which have an area smaller than this value will be printed as normal support.",
  "minimum_roof_area",
  "mm\u00b2",
  []
 ],
 [
  "Support",
  "Minimum Support Floor Area",
  "Minimum area size for the floors of the support. Polygons which have an area smaller than this value will be printed as normal support.",
  "minimum_bottom_area",
  "mm\u00b2",
  []
 ],
 [
  "Support",
  "Support Interface Horizontal Expansion",
  "Amount of offset applied to the support interface polygons.",
  "support_interface_offset",
  "mm",
  []
 ],
 [
  "Support",
  "Support Roof Horizontal Expansion",
  "Amount of offset applied to the roofs of the support.",
  "support_roof_offset",
  "mm",
  []
 ],
 [
  "Support",
  "Support Floor Horizontal Expansion",
  "Amount of offset applied to the floors of the support.",
  "support_bottom_offset",
  "mm",
  []
 ],
 [
  "Support",
  "Support Interface Priority",
  "How support interface and support will interact when they overlap. Currently only implemented for support roof.",
  "support_interface_priority",
  "",
  [
   "Support preferred",
   "Interface preferred",
   "Support lines preferred",
   "Interface lines preferred",
   "Both overlap"
  ]
 ],
 [
  "Support",
  "Support Interface Line Directions",
  "A list of integer line directions to use. Elements from the list are used sequentially as the layers progress and when the end of the list is reached, it starts at the beginning again. The list items are separated by commas and the whole list is contained in square brackets. Default is an empty list which means use the default angles (alternates between 45 and 135 degrees if interfaces are quite thick or 90 degrees).",
  "support_interface_angles",
  "",
  []
 ],
 [
  "Support",
  "Support Roof Line Directions",
  "A list of integer line directions to use. Elements from the list are used sequentially as the layers progress and when the end of the list is reached, it starts at the beginning again. The list items are separated by commas and the whole list is contained in square brackets. Default is an empty list which means use the default angles (alternates between 45 and 135 degrees if interfaces are quite thick or 90 degrees).",
  "support_roof_angles",
  "",
  []
 ],
 [
  "Support",
  "Support Floor Line Directions",
  "A list of integer line directions to use. Elements from the list are used sequentially as the layers progress and when the end of the list is reached, it starts at the beginning again. The list items are separated by commas and the whole list is contained in square brackets. Default is an empty list which means use the default angles (alternates between 45 and 135 degrees if interfaces are quite thick or 90 degrees).",
  "support_bottom_angles",
  "",
  []
 ],
 [
  "Support",
  "Fan Speed Override",
  "When enabled, the print cooling fan speed is altered for the skin regions immediately above the support.",
  "support_fan_enable",
  "",
  []
 ],
 [
  "Support",
  "Supported Skin Fan Speed",
  "Percentage fan speed to use when printing the skin regions immediately above the support. Using a high fan speed can make the support easier to remove.",
  "support_supported_skin_fan_speed",
  "%",
  []
 ],
 [
  "Support",
  "Use Towers",
  "Use specialized towers to support tiny overhang areas. These towers have a larger diameter than the region they support. Near the overhang the towers' diameter decreases, forming a roof.",
  "support_use_towers",
  "",
  []
 ],
 [
  "Support",
  "Tower Diameter",
  "The diameter of a special tower.",
  "support_tower_diameter",
  "mm",
  []
 ],
 [
  "Support",
  "Maximum Tower-Supported Diameter",
  "Maximum diameter in the X/Y directions of a small area which is to be supported by a specialized support tower.",
  "support_tower_maximum_supported_diameter",
  "mm",
  []
 ],
 [
  "Support",
  "Tower Roof Angle",
  "The angle of a rooftop of a tower. A higher value results in pointed tower roofs, a lower value results in flattened tower roofs.",
  "support_tower_roof_angle",
  "\u00b0",
  []
 ],
 [
  "Support",
  "Drop Down Support Mesh",
  "Make support everywhere below the support mesh, so that there's no overhang in the support mesh.",
  "support_mesh_drop_down",
  "",
  []
 ],
 [
  "Support",
  "Scene Has Support Meshes",
  "There are support meshes present in the scene. This setting is controlled by Cura.",
  "support_meshes_present",
  "",
  []
 ],
 [
  "Support",
  "Support Painting Precision",
  "The precision of the details when generating support based on painting data. A lower precision will provide more details, but increase the slicing time and memory.",
  "support_paint_resolution",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Enable Prime Blob",
  "Whether to prime the filament with a blob before printing. Turning this setting on will ensure that the extruder will have material ready at the nozzle before printing. Printing Brim or Skirt can act like priming too, in which case turning this setting off saves some time.",
  "prime_blob_enable",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Extruder Prime X Position",
  "The X coordinate of the position where the nozzle primes at the start of printing.",
  "extruder_prime_pos_x",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Extruder Prime Y Position",
  "The Y coordinate of the position where the nozzle primes at the start of printing.",
  "extruder_prime_pos_y",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Build Plate Adhesion Type",
  "Different options that help to improve both priming your extrusion and adhesion to the build plate. Brim adds a single layer flat area around the base of your model to prevent warping. Raft adds a thick grid with a roof below the model. Skirt is a line printed around the model, but not connected to the model.",
  "adhesion_type",
  "",
  [
   "Skirt",
   "Brim",
   "Raft",
   "None"
  ]
 ],
 [
  "Build Plate Adhesion",
  "Build Plate Adhesion Extruder",
  "The extruder train to use for printing the skirt/brim/raft. This is used in multi-extrusion.",
  "adhesion_extruder_nr",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Skirt/Brim Extruder",
  "The extruder train to use for printing the skirt or brim. This is used in multi-extrusion.",
  "skirt_brim_extruder_nr",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Extruder",
  "The extruder train to use for printing the first layer of the raft. This is used in multi-extrusion.",
  "raft_base_extruder_nr",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Middle Extruder",
  "The extruder train to use for printing the middle layer of the raft. This is used in multi-extrusion.",
  "raft_interface_extruder_nr",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Top Extruder",
  "The extruder train to use for printing the top layer(s) of the raft. This is used in multi-extrusion.",
  "raft_surface_extruder_nr",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Skirt Line Count",
  "Multiple skirt lines help to prime your extrusion better for small models. Setting this to 0 will disable the skirt.",
  "skirt_line_count",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Skirt Height",
  "Printing the innermost skirt line with multiple layers makes it easy to remove the skirt.",
  "skirt_height",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Skirt Distance",
  "The horizontal distance between the skirt and the first layer of the print.\nThis is the minimum distance. Multiple skirt lines will extend outwards from this distance.",
  "skirt_gap",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Skirt/Brim Minimum Length",
  "The minimum length of the skirt or brim. If this length is not reached by all skirt or brim lines together, more skirt or brim lines will be added until the minimum length is reached. Note: If the line count is set to 0 this is ignored.",
  "skirt_brim_minimal_length",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Brim Width",
  "The distance from the model to the outermost brim line. A larger brim enhances adhesion to the build plate, but also reduces the effective print area.",
  "brim_width",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Brim Line Count",
  "The number of lines used for a brim. More brim lines enhance adhesion to the build plate, but also reduces the effective print area.",
  "brim_line_count",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Brim Distance",
  "The horizontal distance between the first brim line and the outline of the first layer of the print. A small gap can make the brim easier to remove while still providing the thermal benefits.",
  "brim_gap",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Brim Replaces Support",
  "Enforce brim to be printed around the model even if that space would otherwise be occupied by support. This replaces some regions of the first layer of support by brim regions.",
  "brim_replaces_support",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Brim Location",
  "Print a brim on the outside of the model, inside, or both. Depending on the model, this helps reducing the amount of brim you need to remove afterwards, while ensuring a proper bed adhesion.",
  "brim_location",
  "",
  [
   "Outside Only",
   "Inside Only",
   "Everywhere"
  ]
 ],
 [
  "Build Plate Adhesion",
  "Brim Avoid Margin",
  "A brim around a model may touch an other model where you don't want it. This removes all brim within this distance from brimless models.",
  "brim_inside_margin",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Smart Brim",
  "Swap print order of the innermost and second innermost brim lines. This improves brim removal.",
  "brim_smart_ordering",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Extra Margin",
  "If the raft is enabled, this is the extra raft area around the model which is also given a raft. Increasing this margin will create a stronger raft while using more material and leaving less area for your print.",
  "raft_margin",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Extra Margin",
  "If the raft base is enabled, this is the extra raft area around the model which is also given a raft. Increasing this margin will create a stronger raft while using more material and leaving less area for your print.",
  "raft_base_margin",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Middle Extra Margin",
  "If the raft middle is enabled, this is the extra raft area around the model which is also given a raft. Increasing this margin will create a stronger raft while using more material and leaving less area for your print.",
  "raft_interface_margin",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Top Extra Margin",
  "If the raft top is enabled, this is the extra raft area around the model which is also given a raft. Increasing this margin will create a stronger raft while using more material and leaving less area for your print.",
  "raft_surface_margin",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Remove Raft Inside Corners",
  "Remove inside corners from the raft, causing the raft to become convex.",
  "raft_remove_inside_corners",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Remove Raft Base Inside Corners",
  "Remove inside corners from the raft base, causing the raft to become convex.",
  "raft_base_remove_inside_corners",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Remove Raft Middle Inside Corners",
  "Remove inside corners from the raft middle part, causing the raft to become convex.",
  "raft_interface_remove_inside_corners",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Remove Raft Top Inside Corners",
  "Remove inside corners from the raft top part, causing the raft to become convex.",
  "raft_surface_remove_inside_corners",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Smoothing",
  "This setting controls how much inner corners in the raft outline are rounded. Inward corners are rounded to a semi circle with a radius equal to the value given here. This setting also removes holes in the raft outline which are smaller than such a circle.",
  "raft_smoothing",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Smoothing",
  "This setting controls how much inner corners in the raft base outline are rounded. Inward corners are rounded to a semi circle with a radius equal to the value given here. This setting also removes holes in the raft outline which are smaller than such a circle.",
  "raft_base_smoothing",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Middle Smoothing",
  "This setting controls how much inner corners in the raft middle outline are rounded. Inward corners are rounded to a semi circle with a radius equal to the value given here. This setting also removes holes in the raft outline which are smaller than such a circle.",
  "raft_interface_smoothing",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Top Smoothing",
  "This setting controls how much inner corners in the raft top outline are rounded. Inward corners are rounded to a semi circle with a radius equal to the value given here. This setting also removes holes in the raft outline which are smaller than such a circle.",
  "raft_surface_smoothing",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Air Gap",
  "The gap between the final raft layer and the first layer of the model. Only the first layer is raised by this amount to lower the bonding between the raft layer and the model. Makes it easier to peel off the raft.",
  "raft_airgap",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Initial Layer Z Overlap",
  "Make the first and second layer of the model overlap in the Z direction to compensate for the filament lost in the airgap. All models above the first model layer will be shifted down by this amount.\nIt may be noted that sometimes the second layer is printed below initial layer because of this setting. This is intended behavior",
  "layer_0_z_overlap",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Thickness",
  "Layer thickness of the base raft layer. This should be a thick layer which sticks firmly to the printer build plate.",
  "raft_base_thickness",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Line Width",
  "Width of the lines in the base raft layer. These should be thick lines to assist in build plate adhesion.",
  "raft_base_line_width",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Line Spacing",
  "The distance between the raft lines for the base raft layer. Wide spacing makes for easy removal of the raft from the build plate.",
  "raft_base_line_spacing",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Infill Overlap Percentage",
  "The amount of overlap between the infill and the walls of the raft base, as a percentage of the infill line width. A slight overlap allows the walls to connect firmly to the infill.",
  "raft_base_infill_overlap",
  "%",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Infill Overlap",
  "The amount of overlap between the infill and the walls of the raft base. A slight overlap allows the walls to connect firmly to the infill.",
  "raft_base_infill_overlap_mm",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Middle Layers",
  "The number of layers between the base and the surface of the raft. These comprise the main thickness of the raft. Increasing this creates a thicker, sturdier raft.",
  "raft_interface_layers",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Middle Thickness",
  "Layer thickness of the middle raft layer.",
  "raft_interface_thickness",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Middle Line Width",
  "Width of the lines in the middle raft layer. Making the second layer extrude more causes the lines to stick to the build plate.",
  "raft_interface_line_width",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Middle Spacing",
  "The distance between the raft lines for the middle raft layer. The spacing of the middle should be quite wide, while being dense enough to support the top raft layers.",
  "raft_interface_line_spacing",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Interface Z Offset",
  "When printing the first layer of the raft interface, translate by this offset to customize the adhesion between base and interface. A negative offset should improve the adhesion.",
  "raft_interface_z_offset",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Interface Infill Overlap Percentage",
  "The amount of overlap between the infill and the walls of the raft interface, as a percentage of the infill line width. A slight overlap allows the walls to connect firmly to the infill.",
  "raft_interface_infill_overlap",
  "%",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Interface Infill Overlap",
  "The amount of overlap between the infill and the walls of the raft interface. A slight overlap allows the walls to connect firmly to the infill.",
  "raft_interface_infill_overlap_mm",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Top Layers",
  "The number of top layers on top of the 2nd raft layer. These are fully filled layers that the model sits on. 2 layers result in a smoother top surface than 1.",
  "raft_surface_layers",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Top Layer Thickness",
  "Layer thickness of the top raft layers.",
  "raft_surface_thickness",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Top Line Width",
  "Width of the lines in the top surface of the raft. These can be thin lines so that the top of the raft becomes smooth.",
  "raft_surface_line_width",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Top Spacing",
  "The distance between the raft lines for the top raft layers. The spacing should be equal to the line width, so that the surface is solid.",
  "raft_surface_line_spacing",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Surface Z Offset",
  "When printing the first layer of the raft surface, translate by this offset to customize the adhesion between interface and surface. A negative offset should improve the adhesion.",
  "raft_surface_z_offset",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Monotonic Raft Top Surface Order",
  "Print raft top surface lines in an ordering that causes them to always overlap with adjacent lines in a single direction. This takes slightly more time to print, but makes the surface look more consistent, which is also visible on the model bottom surface.",
  "raft_surface_monotonic",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Surface Infill Overlap Percentage",
  "The amount of overlap between the infill and the walls of the raft surface, as a percentage of the infill line width. A slight overlap allows the walls to connect firmly to the infill.",
  "raft_surface_infill_overlap",
  "%",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Surface Infill Overlap",
  "The amount of overlap between the infill and the walls of the raft surface. A slight overlap allows the walls to connect firmly to the infill.",
  "raft_surface_infill_overlap_mm",
  "mm",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Wall Count",
  "The number of contours to print around the linear pattern of the raft.",
  "raft_wall_count",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Wall Count",
  "The number of contours to print around the linear pattern in the base layer of the raft.",
  "raft_base_wall_count",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Middle Wall Count",
  "The number of contours to print around the linear pattern in the middle layers of the raft.",
  "raft_interface_wall_count",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Top Wall Count",
  "The number of contours to print around the linear pattern in the top layers of the raft.",
  "raft_surface_wall_count",
  "",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Print Speed",
  "The speed at which the raft is printed.",
  "raft_speed",
  "mm/s",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Print Speed",
  "The speed at which the base raft layer is printed. This should be printed quite slowly, as the volume of material coming out of the nozzle is quite high.",
  "raft_base_speed",
  "mm/s",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Middle Print Speed",
  "The speed at which the middle raft layer is printed. This should be printed quite slowly, as the volume of material coming out of the nozzle is quite high.",
  "raft_interface_speed",
  "mm/s",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Top Print Speed",
  "The speed at which the top raft layers are printed. These should be printed a bit slower, so that the nozzle can slowly smooth out adjacent surface lines.",
  "raft_surface_speed",
  "mm/s",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Print Acceleration",
  "The acceleration with which the raft is printed.",
  "raft_acceleration",
  "mm/s\u00b2",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Print Acceleration",
  "The acceleration with which the base raft layer is printed.",
  "raft_base_acceleration",
  "mm/s\u00b2",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Middle Print Acceleration",
  "The acceleration with which the middle raft layer is printed.",
  "raft_interface_acceleration",
  "mm/s\u00b2",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Top Print Acceleration",
  "The acceleration with which the top raft layers are printed.",
  "raft_surface_acceleration",
  "mm/s\u00b2",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Print Jerk",
  "The jerk with which the raft is printed.",
  "raft_jerk",
  "mm/s",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Print Jerk",
  "The jerk with which the base raft layer is printed.",
  "raft_base_jerk",
  "mm/s",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Middle Print Jerk",
  "The jerk with which the middle raft layer is printed.",
  "raft_interface_jerk",
  "mm/s",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Top Print Jerk",
  "The jerk with which the top raft layers are printed.",
  "raft_surface_jerk",
  "mm/s",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Fan Speed",
  "The fan speed for the raft.",
  "raft_fan_speed",
  "%",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Fan Speed",
  "The fan speed for the base raft layer.",
  "raft_base_fan_speed",
  "%",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Middle Fan Speed",
  "The fan speed for the middle raft layer.",
  "raft_interface_fan_speed",
  "%",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Top Fan Speed",
  "The fan speed for the top raft layers.",
  "raft_surface_fan_speed",
  "%",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Flow",
  "The amount of material, relative to a normal extrusion line, to extrude during raft printing. Having an increased flow may improve adhesion and raft structural strength.",
  "raft_flow",
  "%",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Base Flow",
  "The amount of material, relative to a normal extrusion line, to extrude during raft base printing. Having an increased flow may improve adhesion and raft structural strength.",
  "raft_base_flow",
  "%",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Interface Flow",
  "The amount of material, relative to a normal extrusion line, to extrude during raft interface printing. Having an increased flow may improve adhesion and raft structural strength.",
  "raft_interface_flow",
  "%",
  []
 ],
 [
  "Build Plate Adhesion",
  "Raft Surface Flow",
  "The amount of material, relative to a normal extrusion line, to extrude during raft surface printing. Having an increased flow may improve adhesion and raft structural strength.",
  "raft_surface_flow",
  "%",
  []
 ],
 [
  "Build Plate Adhesion",
  "Scan the first layer",
  "Whether to scan the first layer for layer adhesion problems.",
  "machine_scan_first_layer",
  "",
  []
 ],
 [
  "Dual Extrusion",
  "Enable Prime Tower",
  "Print a tower next to the print which serves to prime the material after each nozzle switch.",
  "prime_tower_enable",
  "",
  []
 ],
 [
  "Dual Extrusion",
  "Prime Tower Type",
  "<html>How to generate the prime tower:<ul><li><b>Normal:</b> create a bucket in which secondary materials are primed</li><li><b>Interleaved:</b> create a prime tower as sparse as possible. This will save time and filament, but is only possible if the used materials adhere to each other</li></ul></html>",
  "prime_tower_mode",
  "",
  [
   "Normal",
   "Interleaved"
  ]
 ],
 [
  "Dual Extrusion",
  "Prime Tower Size",
  "The width of the prime tower.",
  "prime_tower_size",
  "mm",
  []
 ],
 [
  "Dual Extrusion",
  "Prime Tower Minimum Volume",
  "The minimum volume for each layer of the prime tower in order to purge enough material.",
  "prime_tower_min_volume",
  "mm\u00b3",
  []
 ],
 [
  "Dual Extrusion",
  "Prime Tower Maximum Bridging Distance",
  "The maximum length of the branches which may be printed over the air.",
  "prime_tower_max_bridging_distance",
  "mm",
  []
 ],
 [
  "Dual Extrusion",
  "Prime Tower Minimum Shell Thickness",
  "The minimum thickness of the prime tower shell. You may increase it to make the prime tower stronger.",
  "prime_tower_min_shell_thickness",
  "mm",
  []
 ],
 [
  "Dual Extrusion",
  "Prime Tower X Position",
  "The x coordinate of the position of the prime tower.",
  "prime_tower_position_x",
  "mm",
  []
 ],
 [
  "Dual Extrusion",
  "Prime Tower Y Position",
  "The y coordinate of the position of the prime tower.",
  "prime_tower_position_y",
  "mm",
  []
 ],
 [
  "Dual Extrusion",
  "Wipe Inactive Nozzle on Prime Tower",
  "After printing the prime tower with one nozzle, wipe the oozed material from the other nozzle off on the prime tower.",
  "prime_tower_wipe_enabled",
  "",
  []
 ],
 [
  "Dual Extrusion",
  "Prime Tower Base",
  "By enabling this setting, your prime-tower will get a brim, even if the model doesn't. If you want a sturdier base for a high tower, you can increase the base height.",
  "prime_tower_brim_enable",
  "",
  []
 ],
 [
  "Dual Extrusion",
  "Prime Tower Base Size",
  "The width of the prime tower brim/base. A larger base enhances adhesion to the build plate, but also reduces the effective print area.",
  "prime_tower_base_size",
  "mm",
  []
 ],
 [
  "Dual Extrusion",
  "Prime Tower Base Height",
  "The height of the prime tower base. Increasing this value will result in a more sturdy prime tower because the base will be wider. If this setting is too low, the prime tower will not have a sturdy base.",
  "prime_tower_base_height",
  "mm",
  []
 ],
 [
  "Dual Extrusion",
  "Prime Tower Base Slope",
  "The magnitude factor used for the slope of the prime tower base. If you increase this value, the base will become slimmer. If you decrease it, the base will become thicker.",
  "prime_tower_base_curve_magnitude",
  "",
  []
 ],
 [
  "Dual Extrusion",
  "Prime Tower Raft Line Spacing",
  "The distance between the raft lines for the unique prime tower raft layer. Wide spacing makes for easy removal of the raft from the build plate.",
  "prime_tower_raft_base_line_spacing",
  "mm",
  []
 ],
 [
  "Dual Extrusion",
  "Enable Ooze Shield",
  "Enable exterior ooze shield. This will create a shell around the model which is likely to wipe a second nozzle if it's at the same height as the first nozzle.",
  "ooze_shield_enabled",
  "",
  []
 ],
 [
  "Dual Extrusion",
  "Ooze Shield Angle",
  "The maximum angle a part in the ooze shield will have. With 0 degrees being vertical, and 90 degrees being horizontal. A smaller angle leads to less failed ooze shields, but more material.",
  "ooze_shield_angle",
  "\u00b0",
  []
 ],
 [
  "Dual Extrusion",
  "Ooze Shield Distance",
  "Distance of the ooze shield from the print, in the X/Y directions.",
  "ooze_shield_dist",
  "mm",
  []
 ],
 [
  "Dual Extrusion",
  "Nozzle Switch Retraction Distance",
  "The amount of retraction when switching extruders. Set to 0 for no retraction at all. This should generally be the same as the length of the heat zone.",
  "switch_extruder_retraction_amount",
  "mm",
  []
 ],
 [
  "Dual Extrusion",
  "Nozzle Switch Retraction Speed",
  "The speed at which the filament is retracted. A higher retraction speed works better, but a very high retraction speed can lead to filament grinding.",
  "switch_extruder_retraction_speeds",
  "mm/s",
  []
 ],
 [
  "Dual Extrusion",
  "Nozzle Switch Retract Speed",
  "The speed at which the filament is retracted during a nozzle switch retract.",
  "switch_extruder_retraction_speed",
  "mm/s",
  []
 ],
 [
  "Dual Extrusion",
  "Nozzle Switch Prime Speed",
  "The speed at which the filament is pushed back after a nozzle switch retraction.",
  "switch_extruder_prime_speed",
  "mm/s",
  []
 ],
 [
  "Dual Extrusion",
  "Nozzle Switch Extra Prime Amount",
  "Extra material to prime after nozzle switching.",
  "switch_extruder_extra_prime_amount",
  "mm\u00b3",
  []
 ],
 [
  "Dual Extrusion",
  "Generate Interlocking Structure",
  "At the locations where models touch, generate an interlocking beam structure. This improves the adhesion between models, especially models printed in different materials.",
  "interlocking_enable",
  "",
  []
 ],
 [
  "Dual Extrusion",
  "Interlocking Beam Width",
  "The width of the interlocking structure beams.",
  "interlocking_beam_width",
  "mm",
  []
 ],
 [
  "Dual Extrusion",
  "Interlocking Structure Orientation",
  "The height of the beams of the interlocking structure, measured in number of layers. Less layers is stronger, but more prone to defects.",
  "interlocking_orientation",
  "\u00b0",
  []
 ],
 [
  "Dual Extrusion",
  "Interlocking Beam Layer Count",
  "The height of the beams of the interlocking structure, measured in number of layers. Less layers is stronger, but more prone to defects.",
  "interlocking_beam_layer_count",
  "",
  []
 ],
 [
  "Dual Extrusion",
  "Interlocking Depth",
  "The distance from the boundary between models to generate interlocking structure, measured in cells. Too few cells will result in poor adhesion.",
  "interlocking_depth",
  "",
  []
 ],
 [
  "Dual Extrusion",
  "Interlocking Boundary Avoidance",
  "The distance from the outside of a model where interlocking structures will not be generated, measured in cells.",
  "interlocking_boundary_avoidance",
  "",
  []
 ],
 [
  "Dual Extrusion",
  "Multi-material Precision",
  "The precision of the details when generating multi-material shapes based on painting data. A lower precision will provide more details, but increase the slicing time and memory.",
  "multi_material_paint_resolution",
  "mm",
  []
 ],
 [
  "Dual Extrusion",
  "Multi-material Depth",
  "The depth of the painted details inside the model. A higher depth will provide a better interlocking, but increase slicing time and memory. Set a very high value to go as deep as possible. The actually calculated depth may vary.",
  "multi_material_paint_depth",
  "mm",
  []
 ],
 [
  "Mesh Fixes",
  "Union Overlapping Volumes",
  "Ignore the internal geometry arising from overlapping volumes within a mesh and print the volumes as one. This may cause unintended internal cavities to disappear.",
  "meshfix_union_all",
  "",
  []
 ],
 [
  "Mesh Fixes",
  "Remove All Holes",
  "Remove the holes in each layer and keep only the outside shape. This will ignore any invisible internal geometry. However, it also ignores layer holes which can be viewed from above or below.",
  "meshfix_union_all_remove_holes",
  "",
  []
 ],
 [
  "Mesh Fixes",
  "Extensive Stitching",
  "Extensive stitching tries to stitch up open holes in the mesh by closing the hole with touching polygons. This option can introduce a lot of processing time.",
  "meshfix_extensive_stitching",
  "",
  []
 ],
 [
  "Mesh Fixes",
  "Keep Disconnected Faces",
  "Normally Cura tries to stitch up small holes in the mesh and remove parts of a layer with big holes. Enabling this option keeps those parts which cannot be stitched. This option should be used as a last resort option when everything else fails to produce proper g-code.",
  "meshfix_keep_open_polygons",
  "",
  []
 ],
 [
  "Mesh Fixes",
  "Merged Meshes Overlap",
  "Make meshes which are touching each other overlap a bit. This makes them bond together better.",
  "multiple_mesh_overlap",
  "mm",
  []
 ],
 [
  "Mesh Fixes",
  "Remove Mesh Intersection",
  "Remove areas where multiple meshes are overlapping with each other. This may be used if merged dual material objects overlap with each other.",
  "carve_multiple_volumes",
  "",
  []
 ],
 [
  "Mesh Fixes",
  "Alternate Mesh Removal",
  "Switch to which mesh intersecting volumes will belong with every layer, so that the overlapping meshes become interwoven. Turning this setting off will cause one of the meshes to obtain all of the volume in the overlap, while it is removed from the other meshes.",
  "alternate_carve_order",
  "",
  []
 ],
 [
  "Mesh Fixes",
  "Remove Empty First Layers",
  "Remove empty layers beneath the first printed layer if they are present. Disabling this setting can cause empty first layers if the Slicing Tolerance setting is set to Exclusive or Middle. It will be ignored if support is present.",
  "remove_empty_first_layers",
  "",
  []
 ],
 [
  "Mesh Fixes",
  "Maximum Resolution",
  "The minimum size of a line segment after slicing. If you increase this, the mesh will have a lower resolution. This may allow the printer to keep up with the speed it has to process g-code and will increase slice speed by removing details of the mesh that it can't process anyway.",
  "meshfix_maximum_resolution",
  "mm",
  []
 ],
 [
  "Mesh Fixes",
  "Maximum Travel Resolution",
  "The minimum size of a travel line segment after slicing. If you increase this, the travel moves will have less smooth corners. This may allow the printer to keep up with the speed it has to process g-code, but it may cause model avoidance to become less accurate.",
  "meshfix_maximum_travel_resolution",
  "mm",
  []
 ],
 [
  "Mesh Fixes",
  "Maximum Deviation",
  "The maximum deviation allowed when reducing the resolution for the Maximum Resolution setting. If you increase this, the print will be less accurate, but the g-code will be smaller. Maximum Deviation is a limit for Maximum Resolution, so if the two conflict the Maximum Deviation will always be held true.",
  "meshfix_maximum_deviation",
  "mm",
  []
 ],
 [
  "Mesh Fixes",
  "Maximum Extrusion Area Deviation",
  "The maximum extrusion area deviation allowed when removing intermediate points from a straight line. An intermediate point may serve as width-changing point in a long straight line. Therefore, if it is removed, it will cause the line to have a uniform width and, as a result, lose (or gain) a bit of extrusion area. If you increase this you may notice slight under- (or over-) extrusion in between straight parallel walls, as more intermediate width-changing points will be allowed to be removed. Your print will be less accurate, but the g-code will be smaller.",
  "meshfix_maximum_extrusion_area_deviation",
  "\u03bcm\u00b2",
  []
 ],
 [
  "Mesh Fixes",
  "Enable Fluid Motion",
  "When enabled tool paths are corrected for printers with smooth motion planners. Small movements that deviate from the general tool path direction are smoothed to improve fluid motions.",
  "meshfix_fluid_motion_enabled",
  "",
  []
 ],
 [
  "Mesh Fixes",
  "Fluid Motion Shift Distance",
  "Distance points are shifted to smooth the path",
  "meshfix_fluid_motion_shift_distance",
  "mm",
  []
 ],
 [
  "Mesh Fixes",
  "Fluid Motion Small Distance",
  "Distance points are shifted to smooth the path",
  "meshfix_fluid_motion_small_distance",
  "mm",
  []
 ],
 [
  "Mesh Fixes",
  "Fluid Motion Angle",
  "If a toolpath-segment deviates more than this angle from the general motion it is smoothed.",
  "meshfix_fluid_motion_angle",
  "\u00b0",
  []
 ],
 [
  "Special Modes",
  "Print Sequence",
  "Whether to print all models one layer at a time or to wait for one model to finish, before moving on to the next. One at a time mode is possible if a) only one extruder is enabled and b) all models are separated in such a way that the whole print head can move in between and all models are lower than the distance between the nozzle and the X/Y axes.",
  "print_sequence",
  "",
  [
   "All at Once",
   "One at a Time"
  ]
 ],
 [
  "Special Modes",
  "Set Print Sequence Manually",
  "Allows you to order the object list to manually set the print sequence. First object from the list will be printed first.",
  "user_defined_print_order_enabled",
  "",
  []
 ],
 [
  "Special Modes",
  "Infill Mesh",
  "Use this mesh to modify the infill of other meshes with which it overlaps. Replaces infill regions of other meshes with regions for this mesh. It's suggested to only print one Wall and no Top/Bottom Skin for this mesh.",
  "infill_mesh",
  "",
  []
 ],
 [
  "Special Modes",
  "Mesh Processing Rank",
  "Determines the priority of this mesh when considering multiple overlapping infill meshes. Areas where multiple infill meshes overlap will take on the settings of the mesh with the highest rank. An infill mesh with a higher rank will modify the infill of infill meshes with lower rank and normal meshes.",
  "infill_mesh_order",
  "",
  []
 ],
 [
  "Special Modes",
  "Cutting Mesh",
  "Limit the volume of this mesh to within other meshes. You can use this to make certain areas of one mesh print with different settings and with a whole different extruder.",
  "cutting_mesh",
  "",
  []
 ],
 [
  "Special Modes",
  "Mold",
  "Print models as a mold, which can be cast in order to get a model which resembles the models on the build plate.",
  "mold_enabled",
  "",
  []
 ],
 [
  "Special Modes",
  "Minimal Mold Width",
  "The minimal distance between the outside of the mold and the outside of the model.",
  "mold_width",
  "mm",
  []
 ],
 [
  "Special Modes",
  "Mold Roof Height",
  "The height above horizontal parts in your model which to print mold.",
  "mold_roof_height",
  "mm",
  []
 ],
 [
  "Special Modes",
  "Mold Angle",
  "The angle of overhang of the outer walls created for the mold. 0\u00b0 will make the outer shell of the mold vertical, while 90\u00b0 will make the outside of the model follow the contour of the model.",
  "mold_angle",
  "\u00b0",
  []
 ],
 [
  "Special Modes",
  "Support Mesh",
  "Use this mesh to specify support areas. This can be used to generate support structure.",
  "support_mesh",
  "",
  []
 ],
 [
  "Special Modes",
  "Anti Overhang Mesh",
  "Use this mesh to specify where no part of the model should be detected as overhang. This can be used to remove unwanted support structure.",
  "anti_overhang_mesh",
  "",
  []
 ],
 [
  "Special Modes",
  "Surface Mode",
  "Treat the model as a surface only, a volume, or volumes with loose surfaces. The normal print mode only prints enclosed volumes. \"Surface\" prints a single wall tracing the mesh surface with no infill and no top/bottom skin. \"Both\" prints enclosed volumes like normal and any remaining polygons as surfaces.",
  "magic_mesh_surface_mode",
  "",
  [
   "Normal",
   "Surface",
   "Both"
  ]
 ],
 [
  "Special Modes",
  "Spiralize Outer Contour",
  "Spiralize smooths out the Z move of the outer edge. This will create a steady Z increase over the whole print. This feature turns a solid model into a single walled print with a solid bottom. This feature should only be enabled when each layer only contains a single part.",
  "magic_spiralize",
  "",
  []
 ],
 [
  "Special Modes",
  "Smooth Spiralized Contours",
  "Smooth the spiralized contours to reduce the visibility of the Z seam (the Z seam should be barely visible on the print but will still be visible in the layer view). Note that smoothing will tend to blur fine surface details.",
  "smooth_spiralized_contours",
  "",
  []
 ],
 [
  "Special Modes",
  "Relative Extrusion",
  "Use relative extrusion rather than absolute extrusion. Using relative E-steps makes for easier post-processing of the g-code. However, it's not supported by all printers and it may produce very slight deviations in the amount of deposited material compared to absolute E-steps. Irrespective of this setting, the extrusion mode will always be set to absolute before any g-code script is output.",
  "relative_extrusion",
  "",
  []
 ],
 [
  "Experimental",
  "Slicing Tolerance",
  "Vertical tolerance in the sliced layers. The contours of a layer are normally generated by taking cross sections through the middle of each layer's thickness (Middle). Alternatively each layer can have the areas which fall inside of the volume throughout the entire thickness of the layer (Exclusive) or a layer has the areas which fall inside anywhere within the layer (Inclusive). Inclusive retains the most details, Exclusive makes for the best fit and Middle stays closest to the original surface.",
  "slicing_tolerance",
  "",
  [
   "Middle",
   "Exclusive",
   "Inclusive"
  ]
 ],
 [
  "Experimental",
  "Infill Travel Optimization",
  "When enabled, the order in which the infill lines are printed is optimized to reduce the distance travelled. The reduction in travel time achieved very much depends on the model being sliced, infill pattern, density, etc. Note that, for some models that have many small areas of infill, the time to slice the model may be greatly increased.",
  "infill_enable_travel_optimization",
  "",
  []
 ],
 [
  "Experimental",
  "Flow Temperature Graph",
  "Data linking material flow (in mm3 per second) to temperature (degrees Celsius).",
  "material_flow_temp_graph",
  "[[mm\u00b3,\u00b0C]]",
  []
 ],
 [
  "Experimental",
  "Minimum Polygon Circumference",
  "Polygons in sliced layers that have a circumference smaller than this amount will be filtered out. Lower values lead to higher resolution mesh at the cost of slicing time. It is meant mostly for high resolution SLA printers and very tiny 3D models with a lot of details.",
  "minimum_polygon_circumference",
  "mm",
  []
 ],
 [
  "Experimental",
  "Break Up Support In Chunks",
  "Skip some support line connections to make the support structure easier to break away. This setting is applicable to the Zig Zag support infill pattern.",
  "support_skip_some_zags",
  "",
  []
 ],
 [
  "Experimental",
  "Support Chunk Size",
  "Leave out a connection between support lines once every N millimeter to make the support structure easier to break away.",
  "support_skip_zag_per_mm",
  "mm",
  []
 ],
 [
  "Experimental",
  "Support Chunk Line Count",
  "Skip one in every N connection lines to make the support structure easier to break away.",
  "support_zag_skip_count",
  "",
  []
 ],
 [
  "Experimental",
  "Enable Draft Shield",
  "This will create a wall around the model, which traps (hot) air and shields against exterior airflow. Especially useful for materials which warp easily.",
  "draft_shield_enabled",
  "",
  []
 ],
 [
  "Experimental",
  "Draft Shield X/Y Distance",
  "Distance of the draft shield from the print, in the X/Y directions.",
  "draft_shield_dist",
  "mm",
  []
 ],
 [
  "Experimental",
  "Draft Shield Limitation",
  "Set the height of the draft shield. Choose to print the draft shield at the full height of the model or at a limited height.",
  "draft_shield_height_limitation",
  "",
  [
   "Full",
   "Limited"
  ]
 ],
 [
  "Experimental",
  "Draft Shield Height",
  "Height limitation of the draft shield. Above this height no draft shield will be printed.",
  "draft_shield_height",
  "mm",
  []
 ],
 [
  "Experimental",
  "Make Overhang Printable",
  "Change the geometry of the printed model such that minimal support is required. Steep overhangs will become shallow overhangs. Overhanging areas will drop down to become more vertical.",
  "conical_overhang_enabled",
  "",
  []
 ],
 [
  "Experimental",
  "Maximum Model Angle",
  "The maximum angle of overhangs after the they have been made printable. At a value of 0\u00b0 all overhangs are replaced by a piece of model connected to the build plate, 90\u00b0 will not change the model in any way.",
  "conical_overhang_angle",
  "\u00b0",
  []
 ],
 [
  "Experimental",
  "Maximum Overhang Hole Area",
  "The maximum area of a hole in the base of the model before it's removed by Make Overhang Printable.  Holes smaller than this will be retained.  A value of 0 mm\u00b2 will fill all holes in the models base.",
  "conical_overhang_hole_size",
  "mm\u00b2",
  []
 ],
 [
  "Experimental",
  "Enable Coasting",
  "Coasting replaces the last part of an extrusion path with a travel path. The oozed material is used to print the last piece of the extrusion path in order to reduce stringing.",
  "coasting_enable",
  "",
  []
 ],
 [
  "Experimental",
  "Coasting Volume",
  "The volume otherwise oozed. This value should generally be close to the nozzle diameter cubed.",
  "coasting_volume",
  "mm\u00b3",
  []
 ],
 [
  "Experimental",
  "Minimum Volume Before Coasting",
  "The smallest volume an extrusion path should have before allowing coasting. For smaller extrusion paths, less pressure has been built up in the bowden tube and so the coasted volume is scaled linearly. This value should always be larger than the Coasting Volume.",
  "coasting_min_volume",
  "mm\u00b3",
  []
 ],
 [
  "Experimental",
  "Coasting Speed",
  "The speed by which to move during coasting, relative to the speed of the extrusion path. A value slightly under 100% is advised, since during the coasting move the pressure in the bowden tube drops.",
  "coasting_speed",
  "%",
  []
 ],
 [
  "Experimental",
  "Cross 3D Pocket Size",
  "The size of pockets at four-way crossings in the cross 3D pattern at heights where the pattern is touching itself.",
  "cross_infill_pocket_size",
  "mm",
  []
 ],
 [
  "Experimental",
  "Cross Infill Density Image",
  "The file location of an image of which the brightness values determine the minimal density at the corresponding location in the infill of the print.",
  "cross_infill_density_image",
  "",
  []
 ],
 [
  "Experimental",
  "Cross Fill Density Image for Support",
  "The file location of an image of which the brightness values determine the minimal density at the corresponding location in the support.",
  "cross_support_density_image",
  "",
  []
 ],
 [
  "Experimental",
  "Enable Conical Support",
  "Make support areas smaller at the bottom than at the overhang.",
  "support_conical_enabled",
  "",
  []
 ],
 [
  "Experimental",
  "Conical Support Angle",
  "The angle of the tilt of conical support. With 0 degrees being vertical, and 90 degrees being horizontal. Smaller angles cause the support to be more sturdy, but consist of more material. Negative angles cause the base of the support to be wider than the top.",
  "support_conical_angle",
  "\u00b0",
  []
 ],
 [
  "Experimental",
  "Conical Support Minimum Width",
  "Minimum width to which the base of the conical support area is reduced. Small widths can lead to unstable support structures.",
  "support_conical_min_width",
  "mm",
  []
 ],
 [
  "Experimental",
  "Fuzzy Skin",
  "Randomly jitter while printing the outer wall, so that the surface has a rough and fuzzy look.",
  "magic_fuzzy_skin_enabled",
  "",
  []
 ],
 [
  "Experimental",
  "Fuzzy Skin Outside Only",
  "Jitter only the parts' outlines and not the parts' holes.",
  "magic_fuzzy_skin_outside_only",
  "",
  []
 ],
 [
  "Experimental",
  "Fuzzy Skin Thickness",
  "The width within which to jitter. It's advised to keep this below the outer wall width, since the inner walls are unaltered.",
  "magic_fuzzy_skin_thickness",
  "mm",
  []
 ],
 [
  "Experimental",
  "Fuzzy Skin Density",
  "The average density of points introduced on each polygon in a layer. Note that the original points of the polygon are discarded, so a low density results in a reduction of the resolution.",
  "magic_fuzzy_skin_point_density",
  "1/mm",
  []
 ],
 [
  "Experimental",
  "Fuzzy Skin Point Distance",
  "The average distance between the random points introduced on each line segment. Note that the original points of the polygon are discarded, so a high smoothness results in a reduction of the resolution. This value must be higher than half the Fuzzy Skin Thickness.",
  "magic_fuzzy_skin_point_dist",
  "mm",
  []
 ],
 [
  "Experimental",
  "Flow Rate Compensation Max Extrusion Offset",
  "The maximum distance in mm to move the filament to compensate for changes in flow rate.",
  "flow_rate_max_extrusion_offset",
  "mm",
  []
 ],
 [
  "Experimental",
  "Flow Rate Compensation Factor",
  "How far to move the filament in order to compensate for changes in flow rate, as a percentage of how far the filament would move in one second of extrusion.",
  "flow_rate_extrusion_offset_factor",
  "%",
  []
 ],
 [
  "Experimental",
  "Use Adaptive Layers",
  "Adaptive layers computes the layer heights depending on the shape of the model.",
  "adaptive_layer_height_enabled",
  "",
  []
 ],
 [
  "Experimental",
  "Adaptive Layers Maximum Variation",
  "The maximum allowed height different from the base layer height.",
  "adaptive_layer_height_variation",
  "mm",
  []
 ],
 [
  "Experimental",
  "Adaptive Layers Variation Step Size",
  "The difference in height of the next layer height compared to the previous one.",
  "adaptive_layer_height_variation_step",
  "mm",
  []
 ],
 [
  "Experimental",
  "Adaptive Layers Topography Size",
  "Target horizontal distance between two adjacent layers. Reducing this setting causes thinner layers to be used to bring the edges of the layers closer together.",
  "adaptive_layer_height_threshold",
  "mm",
  []
 ],
 [
  "Experimental",
  "Overhanging Wall Angle",
  "Walls that overhang more than this angle will be printed using overhanging wall settings. When the value is 90, no walls will be treated as overhanging. Furthermore, any line that's less than half overhanging will also not be treated as overhang.",
  "wall_overhang_angle",
  "\u00b0",
  []
 ],
 [
  "Experimental",
  "Minimum Layer Time with Overhang",
  "The minimum time spent in a layer that contains overhanging extrusions. This forces the printer to slow down, to at least spend the time set here in one layer. This allows the printed material to cool down properly before printing the next layer. Layers may still take shorter than the minimal layer time if Lift Head is disabled and if the Minimum Speed would otherwise be violated.",
  "cool_min_layer_time_overhang",
  "s",
  []
 ],
 [
  "Experimental",
  "Minimum Overhang Segment Length",
  "When trying to apply the minimum layer time specific for overhanging layers, it will be applied only if at least one consecutive overhanging extrusion move is longer than this value.",
  "cool_min_layer_time_overhang_min_segment_length",
  "mm",
  []
 ],
 [
  "Experimental",
  "Seam Overhanging Wall Angle",
  "Try to prevent seams on walls that overhang more than this angle. When the value is 90, no walls will be treated as overhanging.",
  "seam_overhang_angle",
  "\u00b0",
  []
 ],
 [
  "Experimental",
  "Overhanging Wall Speeds",
  "Overhanging walls will be printed at a percentage of their normal print speed. You can specify multiple values, so that even more overhanging walls will be printed even slower, e.g. by setting [75, 50, 25]",
  "wall_overhang_speed_factors",
  "%",
  []
 ],
 [
  "Experimental",
  "Enable Bridge Settings",
  "Detect bridges and modify print speed, flow and fan settings while bridges are printed.",
  "bridge_settings_enabled",
  "",
  []
 ],
 [
  "Experimental",
  "Maximum Bridge Deviation",
  "Bridge-walls shouldn't deviate from straight lines more than this, anything that falls outside of the area of maximum allowed deviation (defined by the aligned bounding box around the anchor points) isn't considered a bridging wall. Skin lines are already straight.",
  "bridge_wall_max_deviation",
  "mm",
  []
 ],
 [
  "Experimental",
  "Minimum Bridge Wall Length",
  "Unsupported walls shorter than this will be printed using the normal wall settings. Longer unsupported walls will be printed using the bridge wall settings.",
  "bridge_wall_min_length",
  "mm",
  []
 ],
 [
  "Experimental",
  "Bridge Skin Support Threshold",
  "If a skin region is supported for less than this percentage of its area, print it using the bridge settings. Otherwise it is printed using the normal skin settings.",
  "bridge_skin_support_threshold",
  "%",
  []
 ],
 [
  "Experimental",
  "Bridge Wall Coasting",
  "This controls the distance the extruder should coast immediately before a bridge wall begins. Coasting before the bridge starts can reduce the pressure in the nozzle and may produce a flatter bridge.",
  "bridge_wall_coast",
  "%",
  []
 ],
 [
  "Experimental",
  "Bridge Wall Speed",
  "The speed at which the bridge walls are printed.",
  "bridge_wall_speed",
  "mm/s",
  []
 ],
 [
  "Experimental",
  "Bridge Wall Flow",
  "When printing bridge walls, the amount of material extruded is multiplied by this value.",
  "bridge_wall_material_flow",
  "%",
  []
 ],
 [
  "Experimental",
  "Bridge Skin Speed",
  "The speed at which bridge skin regions are printed.",
  "bridge_skin_speed",
  "mm/s",
  []
 ],
 [
  "Experimental",
  "Bridge Skin Flow",
  "When printing bridge skin regions, the amount of material extruded is multiplied by this value.",
  "bridge_skin_material_flow",
  "%",
  []
 ],
 [
  "Experimental",
  "Bridge Skin Density",
  "The density of the bridge skin layer. Values less than 100 will increase the gaps between the skin lines.",
  "bridge_skin_density",
  "%",
  []
 ],
 [
  "Experimental",
  "Bridge Fan Speed",
  "Percentage fan speed to use when printing bridge walls and skin.",
  "bridge_fan_speed",
  "%",
  []
 ],
 [
  "Experimental",
  "Interlace Bridge Lines",
  "When enabled, bridging lines will be printed interlaced, i.e. in 2 monotonic passes so that adjacent lines won't be printed just after each other. The lines of the first pass then have more time to cool down and are stronger when the second pass is added.",
  "bridge_interlace_lines",
  "",
  []
 ],
 [
  "Experimental",
  "Bridge Has Multiple Layers",
  "If enabled, the second and third layers above the air are printed using the following settings. Otherwise, those layers are printed using the normal settings.",
  "bridge_enable_more_layers",
  "",
  []
 ],
 [
  "Experimental",
  "Bridge Second Skin Speed",
  "Print speed to use when printing the second bridge skin layer.",
  "bridge_skin_speed_2",
  "mm/s",
  []
 ],
 [
  "Experimental",
  "Bridge Second Skin Flow",
  "When printing the second bridge skin layer, the amount of material extruded is multiplied by this value.",
  "bridge_skin_material_flow_2",
  "%",
  []
 ],
 [
  "Experimental",
  "Bridge Second Skin Density",
  "The density of the second bridge skin layer. Values less than 100 will increase the gaps between the skin lines.",
  "bridge_skin_density_2",
  "%",
  []
 ],
 [
  "Experimental",
  "Bridge Second Skin Fan Speed",
  "Percentage fan speed to use when printing the second bridge skin layer.",
  "bridge_fan_speed_2",
  "%",
  []
 ],
 [
  "Experimental",
  "Bridge Third Skin Speed",
  "Print speed to use when printing the third bridge skin layer.",
  "bridge_skin_speed_3",
  "mm/s",
  []
 ],
 [
  "Experimental",
  "Bridge Third Skin Flow",
  "When printing the third bridge skin layer, the amount of material extruded is multiplied by this value.",
  "bridge_skin_material_flow_3",
  "%",
  []
 ],
 [
  "Experimental",
  "Bridge Third Skin Density",
  "The density of the third bridge skin layer. Values less than 100 will increase the gaps between the skin lines.",
  "bridge_skin_density_3",
  "%",
  []
 ],
 [
  "Experimental",
  "Bridge Third Skin Fan Speed",
  "Percentage fan speed to use when printing the third bridge skin layer.",
  "bridge_fan_speed_3",
  "%",
  []
 ],
 [
  "Experimental",
  "Wipe Nozzle Between Layers",
  "Whether to include nozzle wipe G-Code between layers (maximum 1 per layer). Enabling this setting could influence behavior of retract at layer change. Please use Wipe Retraction settings to control retraction at layers where the wipe script will be working.",
  "clean_between_layers",
  "",
  []
 ],
 [
  "Experimental",
  "Material Volume Between Wipes",
  "Maximum material that can be extruded before another nozzle wipe is initiated. If this value is less than the volume of material required in a layer, the setting has no effect in this layer, i.e. it is limited to one wipe per layer.",
  "max_extrusion_before_wipe",
  "mm\u00b3",
  []
 ],
 [
  "Experimental",
  "Wipe Retraction Enable",
  "Retract the filament when the nozzle is moving over a non-printed area.",
  "wipe_retraction_enable",
  "",
  []
 ],
 [
  "Experimental",
  "Wipe Retraction Distance",
  "Amount to retract the filament so it does not ooze during the wipe sequence.",
  "wipe_retraction_amount",
  "mm",
  []
 ],
 [
  "Experimental",
  "Wipe Retraction Extra Prime Amount",
  "Some material can ooze away during a wipe travel moves, which can be compensated for here.",
  "wipe_retraction_extra_prime_amount",
  "mm\u00b3",
  []
 ],
 [
  "Experimental",
  "Wipe Retraction Speed",
  "The speed at which the filament is retracted and primed during a wipe retraction move.",
  "wipe_retraction_speed",
  "mm/s",
  []
 ],
 [
  "Experimental",
  "Wipe Retraction Retract Speed",
  "The speed at which the filament is retracted during a wipe retraction move.",
  "wipe_retraction_retract_speed",
  "mm/s",
  []
 ],
 [
  "Experimental",
  "Wipe Retraction Prime Speed",
  "The speed at which the filament is primed during a wipe retraction move.",
  "wipe_retraction_prime_speed",
  "mm/s",
  []
 ],
 [
  "Experimental",
  "Wipe Pause",
  "Pause after the unretract.",
  "wipe_pause",
  "s",
  []
 ],
 [
  "Experimental",
  "Wipe Z Hop",
  "When wiping, the build plate is lowered to create clearance between the nozzle and the print. It prevents the nozzle from hitting the print during travel moves, reducing the chance to knock the print from the build plate.",
  "wipe_hop_enable",
  "",
  []
 ],
 [
  "Experimental",
  "Wipe Z Hop Height",
  "The height difference when performing a Z Hop.",
  "wipe_hop_amount",
  "mm",
  []
 ],
 [
  "Experimental",
  "Wipe Hop Speed",
  "Speed to move the z-axis during the hop.",
  "wipe_hop_speed",
  "mm/s",
  []
 ],
 [
  "Experimental",
  "Wipe Brush X Position",
  "X location where wipe script will start.",
  "wipe_brush_pos_x",
  "mm",
  []
 ],
 [
  "Experimental",
  "Wipe Repeat Count",
  "Number of times to move the nozzle across the brush.",
  "wipe_repeat_count",
  "",
  []
 ],
 [
  "Experimental",
  "Wipe Move Distance",
  "The distance to move the head back and forth across the brush.",
  "wipe_move_distance",
  "mm",
  []
 ],
 [
  "Experimental",
  "Small Hole Max Size",
  "Holes and part outlines with a diameter smaller than this will be printed using Small Feature Speed.",
  "small_hole_max_size",
  "mm",
  []
 ],
 [
  "Experimental",
  "Small Feature Max Length",
  "Feature outlines that are shorter than this length will be printed using Small Feature Speed.",
  "small_feature_max_length",
  "mm",
  []
 ],
 [
  "Experimental",
  "Small Feature Speed",
  "Small features will be printed at this percentage of their normal print speed. Slower printing can help with adhesion and accuracy.",
  "small_feature_speed_factor",
  "%",
  []
 ],
 [
  "Experimental",
  "Small Feature Initial Layer Speed",
  "Small features on the first layer will be printed at this percentage of their normal print speed. Slower printing can help with adhesion and accuracy.",
  "small_feature_speed_factor_0",
  "%",
  []
 ],
 [
  "Experimental",
  "Alternate Wall Directions",
  "Alternate wall directions every other layer and inset. Useful for materials that can build up stress, like for metal printing.",
  "material_alternate_walls",
  "",
  []
 ],
 [
  "Experimental",
  "Group Outer Walls",
  "Outer walls of different islands in the same layer are printed in sequence. When enabled the amount of flow changes is limited because walls are printed one type at a time, when disabled the number of travels between islands is reduced because walls in the same islands are grouped.",
  "group_outer_walls",
  "",
  []
 ],
 [
  "Experimental",
  "Retraction During Travel Move",
  "<html>The ratio of retraction performed during the travel move, with the remainder completed while the nozzle is stationary, before traveling<ul><li>When 0, the entire retraction is performed while stationary, before the travel begins</li><li>When 100, the entire retraction is performed during the travel move, bypassing the stationary phase</li></ul></html>",
  "retraction_during_travel_ratio",
  "%",
  []
 ],
 [
  "Experimental",
  "Keep Retracting During Travel",
  "When retraction during travel is enabled, and there is more than enough time to perform a full retract during a travel move, spread the retraction over the whole travel move with a lower retraction speed, so that we do not travel with a non-retracting nozzle. This can help reducing oozing.",
  "keep_retracting_during_travel",
  "",
  []
 ],
 [
  "Experimental",
  "Prime During Travel Move",
  "<html>The ratio of priming performed during the travel move, with the remainder completed while the nozzle is stationary, after traveling<ul><li>When 0, the entire priming is performed while stationary, after the travel ends</li><li>When 100, the entire priming is performed during the travel move, allowing the print to start immediately</li></ul></html>",
  "prime_during_travel_ratio",
  "%",
  []
 ],
 [
  "Experimental",
  "Scarf Seam Length",
  "Determines the length of the scarf seam, a seam type that should make the Z seam less visible. Must be higher than 0 to be effective.",
  "scarf_joint_seam_length",
  "mm",
  []
 ],
 [
  "Experimental",
  "Scarf Seam Start Height",
  "The ratio of the selected layer height at which the scarf seam will begin. A lower number will result in a larger seam height. Must be lower than 100 to be effective.",
  "scarf_joint_seam_start_height_ratio",
  "%",
  []
 ],
 [
  "Experimental",
  "Scarf Seam Step Length",
  "Determines the length of each step in the flow change when extruding along the scarf seam. A smaller distance will result in a more precise but also more complex G-code.",
  "scarf_split_distance",
  "mm",
  []
 ],
 [
  "Experimental",
  "Outer Wall Start Speed Ratio",
  "This is the ratio of the top speed to start with when printing an outer wall.",
  "wall_0_start_speed_ratio",
  "%",
  []
 ],
 [
  "Experimental",
  "Outer Wall Start Acceleration",
  "This is the acceleration with which to reach the top speed when printing an outer wall.",
  "wall_0_acceleration",
  "mm/s\u00b2",
  []
 ],
 [
  "Experimental",
  "Outer Wall End Speed Ratio",
  "This is the ratio of the top speed to end with when printing an outer wall.",
  "wall_0_end_speed_ratio",
  "%",
  []
 ],
 [
  "Experimental",
  "Outer Wall End Deceleration",
  "This is the deceleration with which to end printing an outer wall.",
  "wall_0_deceleration",
  "mm/s\u00b2",
  []
 ],
 [
  "Experimental",
  "Outer Wall Speed Split Distance",
  "This is the maximum length of an extrusion path when splitting a longer path to apply the outer wall acceleration/deceleration. A smaller distance will create a more precise but also more verbose G-Code.",
  "wall_0_speed_split_distance",
  "mm",
  []
 ],
 [
  "Experimental",
  "Minimum Infill Line Length",
  "When an infill area generates lines with a total length lower than this value, they will be discarded to avoid printing lots of tiny useless lines. It can help reduce travel moves, retractions and unretractions.",
  "minimum_infill_line_length",
  "mm",
  []
 ],
 [
  "Experimental",
  "Temperature Delta Top Surface",
  "A temperature delta to be applied when printing the top-surface layers. This can help with getting a smoother surface when printing at very high speed. Note that it will be applied without waiting for the temperature to be reached, so it should remain low.",
  "material_delta_temperature_roofing",
  "\u00b0C",
  []
 ],
 [
  "Print Process Reporting",
  "Enable Print Process Reporting",
  "Enable print process reporting for setting threshold values for possible fault detection.",
  "ppr_enable",
  "",
  []
 ],
 [
  "Print Process Reporting",
  "Flow Warning",
  "Limit on the flow warning for detection.",
  "flow_warn_limit",
  "%",
  []
 ],
 [
  "Print Process Reporting",
  "Flow Limit",
  "Limit on flow anomaly for detection.",
  "flow_anomaly_limit",
  "%",
  []
 ],
 [
  "Print Process Reporting",
  "Print temperature Warning",
  "Limit on Print temperature warning for detection.",
  "print_temp_warn_limit",
  "\u00b0C",
  []
 ],
 [
  "Print Process Reporting",
  "Print temperature Limit",
  "Limit on Print Temperature anomaly for detection.",
  "print_temp_anomaly_limit",
  "\u00b0C",
  []
 ],
 [
  "Print Process Reporting",
  "Build Volume temperature Warning",
  "Limit on Build Volume Temperature warning for detection.",
  "bv_temp_warn_limit",
  "\u00b0C",
  []
 ],
 [
  "Print Process Reporting",
  "Build Volume temperature Limit",
  "Limit on Build Volume temperature Anomaly for detection.",
  "bv_temp_anomaly_limit",
  "\u00b0C",
  []
 ],
 [
  "Command Line Settings",
  "Center Object",
  "Whether to center the object on the middle of the build platform (0,0), instead of using the coordinate system in which the object was saved.",
  "center_object",
  "",
  []
 ],
 [
  "Command Line Settings",
  "Mesh Position X",
  "Offset applied to the object in the x direction.",
  "mesh_position_x",
  "",
  []
 ],
 [
  "Command Line Settings",
  "Mesh Position Y",
  "Offset applied to the object in the y direction.",
  "mesh_position_y",
  "",
  []
 ],
 [
  "Command Line Settings",
  "Mesh Position Z",
  "Offset applied to the object in the z direction. With this you can perform what was used to be called 'Object Sink'.",
  "mesh_position_z",
  "",
  []
 ],
 [
  "Command Line Settings",
  "Mesh Rotation Matrix",
  "Transformation matrix to be applied to the model when loading it from file.",
  "mesh_rotation_matrix",
  "",
  []
 ]
];